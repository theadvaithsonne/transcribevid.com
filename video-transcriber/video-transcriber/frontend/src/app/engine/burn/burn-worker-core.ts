/**
 * The worker's side of the protocol (burn-types.ts), kept apart from the worker script so the same handler also runs on the
 * main thread where there is no Worker, and so a spec can drive it.
 */
import { burnVideo, frameAt, inspectVideo } from './burn-engine';
import { sweepBurnFiles } from './burn-files';
import { BurnError } from './burn-types';
import type { BurnProblem, BurnRequest, BurnResponse } from './burn-types';

export type Post = (message: BurnResponse, transfer?: Transferable[]) => void;

function problemOf(e: unknown): { code: BurnProblem; detail: string } {
  if (e instanceof BurnError) return { code: e.code, detail: e.message };
  return { code: 'failed', detail: e instanceof Error ? `${e.name}: ${e.message}` : String(e) };
}

export function createBurnHandler(post: Post) {
  const running = new Map<number, AbortController>();
  return {
    async handle(request: BurnRequest): Promise<void> {
      const { id } = request;
      try {
        if (request.type === 'probe') {
          post({ id, type: 'probed', facts: await inspectVideo(request.file) });
        } else if (request.type === 'frame') {
          const bitmap = await frameAt(request.file, request.time, request.maxWidth);
          post({ id, type: 'framed', bitmap, width: bitmap.width, height: bitmap.height }, [bitmap]);
        } else {
          const abort = new AbortController();
          running.set(id, abort);
          await sweepBurnFiles(); // what an earlier burn left behind
          const result = await burnVideo(request.file, {
            baseName: request.baseName,
            cues: request.cues,
            style: request.style,
            locale: request.locale,
            signal: abort.signal,
            onProgress: (progress) => post({ id, type: 'progress', progress }),
          });
          post({ id, type: 'done', result });
        }
      } catch (e) {
        post({ id, type: 'error', ...problemOf(e) });
      } finally {
        running.delete(id);
      }
    },
    /** stops a burn that is running (the page normally ends the whole worker instead) */
    cancel(id: number) {
      running.get(id)?.abort();
    },
  };
}
