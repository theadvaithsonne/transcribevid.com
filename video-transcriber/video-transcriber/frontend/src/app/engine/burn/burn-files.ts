/**
 * Where the finished video is written. The browser's private file system (OPFS) keeps it on disk, so a 15 minute clip is never
 * held in memory; the page then hands the File to the download. Where OPFS is missing the engine falls back to memory (and
 * a smaller limit, burn-limits.ts).
 *
 * Every file here is called `burn-*` inside one folder, and the next burn (or Cancel) removes what an earlier one left.
 */

const DIRECTORY = 'transcribevid-burn';

interface SyncHandle {
  write(data: Uint8Array, options?: { at?: number }): number;
  truncate(size: number): void;
  flush(): void;
  close(): void;
}
interface FileHandleLike {
  getFile(): Promise<File>;
  createSyncAccessHandle?(): Promise<SyncHandle>;
  createWritable?(): Promise<WritableStream>;
}
interface DirectoryLike {
  getFileHandle(name: string, options?: { create?: boolean }): Promise<FileHandleLike>;
  removeEntry(name: string, options?: { recursive?: boolean }): Promise<void>;
  entries?(): AsyncIterable<[string, unknown]>;
  keys?(): AsyncIterable<string>;
}

/** What mediabunny's StreamTarget writes: bytes at a position (the MP4 writer goes back to fill in sizes). */
export interface WriteChunk {
  type: 'write';
  data: Uint8Array;
  position: number;
}

export interface DiskOutput {
  /** the name inside the burn folder */
  name: string;
  stream: WritableStream<WriteChunk>;
  /** closes the file and returns it (disk backed); call after the writer has finished */
  finish(): Promise<File>;
  /** closes and removes a half-written file */
  discard(): Promise<void>;
}

async function directory(): Promise<DirectoryLike | null> {
  try {
    const storage = (globalThis as { navigator?: { storage?: { getDirectory?: () => Promise<unknown> } } }).navigator?.storage;
    if (!storage?.getDirectory) return null;
    const root = (await storage.getDirectory()) as { getDirectoryHandle(n: string, o?: { create?: boolean }): Promise<DirectoryLike> };
    return await root.getDirectoryHandle(DIRECTORY, { create: true });
  } catch {
    return null;
  }
}

/** Opens `name` for writing in the burn folder, or null when this browser has no private file system we can write to. */
export async function createDiskOutput(name: string): Promise<DiskOutput | null> {
  const dir = await directory();
  if (!dir) return null;
  try {
    const file = await dir.getFileHandle(name, { create: true });
    let closed = false;
    let stream: WritableStream<WriteChunk>;
    let close: () => Promise<void>;
    if (typeof file.createSyncAccessHandle === 'function') {
      // dedicated workers: synchronous writes at a position (also where createWritable is missing, such as Safari)
      const handle = await file.createSyncAccessHandle();
      handle.truncate(0);
      stream = new WritableStream<WriteChunk>({
        write(chunk) {
          let done = 0;
          while (done < chunk.data.byteLength) {
            const n = handle.write(chunk.data.subarray(done), { at: chunk.position + done });
            if (!n) throw new Error('The file could not be written.');
            done += n;
          }
        },
        close() {
          handle.flush();
        },
      });
      close = async () => {
        if (closed) return;
        closed = true;
        try {
          handle.flush();
        } catch {
          // already closed
        }
        handle.close();
      };
    } else if (typeof file.createWritable === 'function') {
      const writable = (await file.createWritable()) as WritableStream<WriteChunk>;
      stream = writable;
      close = async () => {
        if (closed) return;
        closed = true;
        try {
          await writable.close();
        } catch {
          // closed by the writer already
        }
      };
    } else return null;
    return {
      name,
      stream,
      async finish() {
        await close();
        return file.getFile();
      },
      async discard() {
        await close().catch(() => undefined);
        await dir.removeEntry(name).catch(() => undefined);
      },
    };
  } catch {
    return null;
  }
}

/** Removes the files an earlier burn left in the burn folder (best effort; a file still locked is tried again next time). */
export async function sweepBurnFiles(): Promise<void> {
  const dir = await directory();
  if (!dir) return;
  try {
    const names: string[] = [];
    if (dir.keys) for await (const k of dir.keys()) names.push(k);
    else if (dir.entries) for await (const [k] of dir.entries()) names.push(k);
    for (const n of names) await dir.removeEntry(n).catch(() => undefined);
  } catch {
    // nothing to sweep, or the browser does not list folders
  }
}
