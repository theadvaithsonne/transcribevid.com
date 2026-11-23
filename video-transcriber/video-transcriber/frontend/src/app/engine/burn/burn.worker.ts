/**
 * Web Worker entry of the subtitle burner. Start it with
 *   new Worker(new URL('./burn.worker', import.meta.url), { type: 'module' })
 * and speak the protocol in burn-types.ts. WebCodecs, OffscreenCanvas and the private file system all exist in dedicated
 * workers, so decoding, drawing and encoding never touch the page's thread.
 */
import { createBurnHandler } from './burn-worker-core';
import type { BurnRequest } from './burn-types';

const scope = self as unknown as {
  postMessage(message: unknown, transfer?: Transferable[]): void;
  onmessage: ((event: { data: BurnRequest }) => void) | null;
};

const handler = createBurnHandler((message, transfer) => scope.postMessage(message, transfer ?? []));
scope.onmessage = (event) => {
  void handler.handle(event.data);
};
