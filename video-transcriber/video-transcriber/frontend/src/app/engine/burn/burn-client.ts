/**
 * The page's side of the burner: starts the worker when it is first needed, sends it requests and answers with promises.
 * Cancel ends the whole worker, which stops the decoder, the encoder and the file at once and gives every byte back; the next
 * request starts a new worker. Without Workers the same handler runs on the main thread (slower to react, same result).
 */
import { sweepBurnFiles } from './burn-files';
import { BurnError } from './burn-types';
import type { BurnCue, BurnFacts, BurnProgress, BurnRequest, BurnResponse, BurnResult, BurnStyle } from './burn-types';

export interface WorkerLike {
  postMessage(message: BurnRequest, transfer?: Transferable[]): void;
  terminate(): void;
  onmessage: ((event: { data: BurnResponse }) => void) | null;
  onerror: ((event: { message?: string }) => void) | null;
}

export interface BurnInput {
  file: Blob;
  /** the original file's name without its extension */
  baseName: string;
  cues: BurnCue[];
  style: BurnStyle;
  locale: string;
}

export interface BurnRun {
  promise: Promise<BurnResult>;
  cancel(): void;
}

interface Pending {
  resolve(value: never): void;
  reject(error: BurnError): void;
  onProgress?: (p: BurnProgress) => void;
}

function defaultWorker(): WorkerLike {
  if (typeof Worker === 'undefined') return new InlineWorker();
  return new Worker(new URL('./burn.worker', import.meta.url), { type: 'module' }) as unknown as WorkerLike;
}

/** What "a worker" is where there is none: the handler on this thread. */
class InlineWorker implements WorkerLike {
  onmessage: WorkerLike['onmessage'] = null;
  onerror: WorkerLike['onerror'] = null;
  private ended = false;
  private handler = import('./burn-worker-core').then((m) =>
    m.createBurnHandler((message) => {
      if (!this.ended) this.onmessage?.({ data: message });
    }),
  );

  private ids = new Set<number>();

  postMessage(message: BurnRequest): void {
    this.ids.add(message.id);
    void this.handler.then((h) => h.handle(message)).catch((e) => this.onerror?.({ message: String(e) }));
  }

  terminate(): void {
    this.ended = true;
    void this.handler.then((h) => {
      for (const id of this.ids) h.cancel(id);
    });
  }
}

export class BurnClient {
  private worker: WorkerLike | null = null;
  private nextId = 1;
  private pending = new Map<number, Pending>();

  constructor(private readonly makeWorker: () => WorkerLike = defaultWorker) {}

  /** The facts about a video, and whether it can be burned here. */
  probe(file: Blob): Promise<BurnFacts> {
    return this.request<BurnFacts>({ type: 'probe', file });
  }

  /** One picture of the video near `time`, at most `maxWidth` wide (for the preview). */
  frame(file: Blob, time: number, maxWidth: number): Promise<ImageBitmap> {
    return this.request<ImageBitmap>({ type: 'frame', file, time, maxWidth });
  }

  burn(input: BurnInput, onProgress: (p: BurnProgress) => void): BurnRun {
    const promise = this.request<BurnResult>({ type: 'burn', ...input }, onProgress);
    return { promise, cancel: () => this.cancelAll() };
  }

  /** Ends the worker now: everything it holds is freed. Every request still waiting fails with 'cancelled'. */
  cancelAll(): void {
    const worker = this.worker;
    this.worker = null;
    worker?.terminate();
    const waiting = [...this.pending.values()];
    this.pending.clear();
    for (const p of waiting) p.reject(new BurnError('cancelled'));
    // the half-written file is removed once the worker has let go of it
    setTimeout(() => void sweepBurnFiles(), 400);
    setTimeout(() => void sweepBurnFiles(), 3000);
  }

  dispose(): void {
    this.cancelAll();
  }

  private request<T>(body: DistributiveOmit<BurnRequest, 'id'>, onProgress?: (p: BurnProgress) => void): Promise<T> {
    const id = this.nextId++;
    return new Promise<T>((resolve, reject) => {
      let worker: WorkerLike;
      try {
        worker = this.ensure();
      } catch (e) {
        reject(new BurnError('failed', String(e)));
        return;
      }
      this.pending.set(id, { resolve: resolve as (v: never) => void, reject, onProgress });
      const transfer: Transferable[] = [];
      try {
        worker.postMessage({ ...body, id } as BurnRequest, transfer);
      } catch (e) {
        this.pending.delete(id);
        reject(new BurnError('failed', String(e)));
      }
    });
  }

  private ensure(): WorkerLike {
    if (this.worker) return this.worker;
    const worker = this.makeWorker();
    worker.onmessage = (event) => this.onMessage(event.data);
    worker.onerror = (event) => {
      if (this.worker !== worker) return;
      this.worker = null;
      const waiting = [...this.pending.values()];
      this.pending.clear();
      for (const p of waiting) p.reject(new BurnError('failed', event.message ?? 'worker error'));
    };
    this.worker = worker;
    return worker;
  }

  private onMessage(m: BurnResponse): void {
    const p = this.pending.get(m.id);
    if (!p) return;
    switch (m.type) {
      case 'progress':
        p.onProgress?.(m.progress);
        return;
      case 'probed':
        this.pending.delete(m.id);
        p.resolve(m.facts as never);
        return;
      case 'framed':
        this.pending.delete(m.id);
        p.resolve(m.bitmap as never);
        return;
      case 'done':
        this.pending.delete(m.id);
        p.resolve(m.result as never);
        return;
      case 'error':
        this.pending.delete(m.id);
        p.reject(new BurnError(m.code, m.detail));
        return;
    }
  }
}

type DistributiveOmit<T, K extends keyof never> = T extends unknown ? Omit<T, K> : never;
