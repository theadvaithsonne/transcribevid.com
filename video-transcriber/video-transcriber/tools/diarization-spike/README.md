# diarization-spike

Throwaway prototype and measurement harness for the speaker-label study. The result and the decision are in
`docs/in-browser/spike/diarization.md`. Nothing here is part of the product and nothing under `frontend/src` depends on it.

| File | What |
|---|---|
| `src/fbank.mjs` | Kaldi log mel filterbank in plain JavaScript (matches `torchaudio.compliance.kaldi.fbank`, `check-fbank.mjs` / `check-fbank.py`) |
| `src/cluster.mjs` | average-linkage agglomerative clustering on cosine distance (nearest-neighbour chain) |
| `src/diarize.mjs` | `analyse()` (windows, segmentation, voice prints) and `assign()` (clustering, timeline) |
| `make_dataset.py` | builds the test conversations with known turns from FLEURS and Mini LibriSpeech |
| `prep-clean.mjs` | runs the engine's own audio clean-up chain over them (needs `work/bundle/cleanup.mjs`, an esbuild bundle of `frontend/src/app/engine/audio/cleanup.ts`) |
| `run-node.mjs` | runs the prototype over the conversations in Node (onnxruntime-web WASM), caches stage 1, writes every clustering setting |
| `run-browser.mjs`, `browser/` | the same in headless Chrome, one thread, not cross-origin isolated; samples Chrome's memory |
| `run-sherpa.mjs` | reference run with the official sherpa-onnx WebAssembly build (npm `sherpa-onnx` 2.0.3) |
| `score.py`, `sweep.py` | diarization error rate (Hungarian mapping, 0.25 s collar and none), threshold sweeps |
| `word_level.py` | word-level labels on a real transcript (faster-whisper small) |
| `quantize.py` | int8 dynamic quantisation of an embedding model |
| `baseline-mem.mjs`, `time-linkage.mjs`, `try-int8.mjs`, `debug-one.mjs` | small checks |

To build the clean-up bundle: write `work/bundle/entry.ts` with the single line
`export { CleanupChain, PYTHON_ENGINE_CLEANUP } from '../../../../frontend/src/app/engine/audio/cleanup';` and run
`esbuild work/bundle/entry.ts --bundle --format=esm --platform=node --outfile=work/bundle/cleanup.mjs` (esbuild from `frontend/node_modules`).

`work/` (models, audio, results), `results/` and `node_modules/` are git-ignored. Model sources and checksums are in the report, section 12.
