# Spike: speaker labels ("who said what") in the browser

Task `feat-speakers`, a feasibility study. Nothing under `frontend/src` was changed. The report is this file; the throwaway
prototype, the test-set builder, the scoring scripts and the browser harness are in `tools/diarization-spike/` (section 11).
Branch `spike/diarization`, never pushed.

## 1. Result in one screen

**Verdict: GO, as an opt-in "Label speakers" button on the finished transcript, for conversations of 2 to 4 people, with a
"how many speakers?" control and an honest "works best with clear audio" note.** It runs entirely in the visitor's browser on the
onnxruntime-web the engine already ships. It is not a feature to promise for noisy meetings, crosstalk or phone calls: those were not
tested and will be worse than the numbers below.

| | |
|---|---|
| Best option | **pyannote `segmentation-3.0` (ONNX, float32) + 3D-Speaker CAM++ English voice-print model (ONNX, int8 weights) + our own clustering in TypeScript**, on onnxruntime-web (WASM). The same method as pyannote's pipeline and sherpa-onnx's offline diarizer, ported to a few hundred lines of JavaScript. |
| Licences | Segmentation model **MIT** (CNRS 2022; the original Hugging Face repo asks for a click-through form, but the ONNX copy in the sherpa-onnx GitHub release and `onnx-community/pyannote-segmentation-3.0` are public and ungated; the MIT licence text ships with the file). CAM++ **Apache-2.0** (ModelScope card; public GitHub release copy). **No login, token or gated licence is needed for anything we would ship.** Ruled out for licence: Rev Reverb diarization (non-production licence), DiariZen (CC BY-NC). |
| Download | **14.9 MB** recommended: segmentation float32 (5.99 MB) + CAM++ int8 (8.93 MB). Float32 for both is 35.6 MB, int8 for both is 10.5 MB but **int8 segmentation roughly doubles the missed speech and raises the error (section 5.7)**, so it is not recommended. Only fetched when the visitor presses the button; nothing is added to a normal page load. Float32 CAM++ (29.6 MB) is over Cloudflare Pages' 25 MiB per-file limit; the two recommended files fit and can sit next to the VAD model in `public/models/`. |
| Quality (clean read speech, section 5) | **DER 3.1%** (float32 models; **3.2% for the recommended 14.9 MB set**) on 28 held-out conversations of 2 to 4 speakers (87 minutes, speakers never used for tuning), with the speaker count found automatically right in 28 of 28 (27 of 28 for the recommended set). A single speaker was never split into two (10 of 10). Short, noisy, crowd-recorded clips (FLEURS, 36 conversations, 18 min, English, Hindi, Tamil, Spanish) are harder: **DER 14.5% when the count is guessed, 7.4% when the visitor tells us the count** (float32 models, cut 0.60; the recommended set scored the same with the count given and 0.7 points worse with it guessed, section 5.7). Overlapping speech: DER 5.7 to 6.5% (count known), the overlapped words get one speaker. |
| Speed, in Chrome 157 on this PC, 1 thread (the site is not cross-origin isolated) | Recommended configuration **0.13 s of compute per second of audio** (about 8 min per hour of audio; the machine was shared, so +-30%). Float32 for both: 0.176 (about 11 min per hour); int8 for both: 0.096 (about 6 min per hour). Weaker laptops will be slower; not measured. |
| Memory | Whole headless Chrome 503 MB idle, 770 to 913 MB peak while diarising 5 minutes of audio. Clustering one hour of audio (about 1,600 voice prints, synthetic test): 1.8 s, 20 MB. |
| Work | About **8 to 9 working days** for the full feature (engine port with tests, worker and store, UI, exports, 15-language strings, QA). Details in section 8. |
| Confidence | High (about 90%) that it is technically sound and legal to ship. Medium (about 65%) that the accuracy on real meetings and phone calls will be good enough to keep the button without a "beta" label: that needs a field check on the owner's real recordings, which I recommend as day 0 of the build (section 9). |

Things to know before relying on this (details in sections 4, 5 and 9): the test conversations are synthetic (real, one-speaker clips glued
together with pauses), so there is almost no natural cross-talk; the main test corpus is read audiobooks; the FLEURS clips have no speaker
ids, so "different speaker" there rests on "two recordings of the same sentence, or clips from different languages, are different
people"; the machine was shared with other jobs during the timings.

## 2. The options surveyed

What "speaker labels" needs: (1) find where speech is and who is speaking in each short window, including overlap; (2) turn each
speaker's audio into a voice print; (3) group the voice prints of all windows into "Speaker 1, 2, 3"; (4) give each word or line of the
transcript the speaker whose turn it falls in.

| Option | Models and download | Licence and access | Runtime | Fit with the engine | Verdict |
|---|---|---|---|---|---|
| **A. pyannote segmentation-3.0 + CAM++ (or WeSpeaker ResNet34) + own clustering** | 5.99 MB fp32 / 1.54 MB int8 (segmentation) + 29.6 MB fp32 / 8.93 MB int8 (CAM++ en) | MIT / Apache-2.0. Public copies: sherpa-onnx GitHub release (`speaker-segmentation-models`, `speaker-recongition-models`), `onnx-community/pyannote-segmentation-3.0` (ungated, MIT), `Wespeaker/wespeaker-voxceleb-resnet34` (ungated, Apache-2.0, 26.5 MB). The original `pyannote/segmentation-3.0` repo is auto-gated (form), not needed. | onnxruntime-web, WASM execution provider (already in the engine). | Takes the engine's cleaned 16 kHz audio; the same two-session pattern as `engine/vad/silero.ts`. | **Chosen, prototyped and measured.** |
| B. sherpa-onnx WebAssembly (`npm sherpa-onnx` 2.0.3) | Same models. The package is 15.9 MB unpacked, 15.66 MB of it one `.wasm` with its own copy of onnxruntime. | Apache-2.0 (package); models as in A. | Its own WASM, single thread. | A second runtime next to onnxruntime-web, harder to feed from the worker, no streaming progress. | Used as the **reference** to check our port (section 5.5). Not recommended to ship. Single thread it took 0.51 s per s of audio with ResNet34 on a loaded machine, against 0.18 for ours with CAM++; most of that gap is the voice-print model (2.4 times), so I do not claim our port is faster. |
| C. Transformers.js route (`onnx-community/pyannote-segmentation-3.0` + `Xenova/wavlm-base-plus-sv`) | Segmentation as in A; WavLM voice print 101.7 MB (int8) / 402 MB (fp32) | Segmentation MIT; the WavLM card states no licence (not verified) | transformers.js (in the repo already) | The public demo labels speakers inside one chunk only. Linking speakers across the whole file needs the voice prints and the clustering anyway, and WavLM is 10 times the size of CAM++. | No. |
| D. NVIDIA Sortformer 4spk-v2 (end to end, streaming) | 471 MB `.nemo` (a 147 MB q8 GGUF exists, not ONNX) | CC-BY-4.0, ungated | NeMo / PyTorch; no ONNX or web build | At most 4 speakers by design; nothing to run it in a browser. | No. Would need a conversion project and a 150 MB+ download. |
| E. Rev Reverb diarization v1 (pyannote fine-tune) | 28 MB `.bin` (PyTorch) | **Rev Model Non-Production License** (testing, research, personal or evaluation use in non-production environments only; the licence also excludes supplying the model or its outputs in a commercial activity, paid or free, including through a hosted service); auto-gated | PyTorch | n/a | **Ruled out by licence.** |
| F. DiariZen (BUT, WavLM based) | 100 to 278 MB `.bin` | CC-BY-NC-4.0 | PyTorch | n/a | **Ruled out by licence and size.** |
| G. pyannote `speaker-diarization-3.1` / `community-1` pipelines | PyTorch checkpoints | 3.1 MIT, community-1 CC-BY-4.0; both **gated** (form, token) | PyTorch | We would re-host the same two networks as in A. | No. A is the same method without the gate. |
| H. Whisper "tinydiarize" speaker-turn tokens (whisper.cpp) | `small.en-tdrz` only | MIT | whisper.cpp | English only and only that one model; none of our ONNX Whisper sizes has it. | No. |

Embedding model choice inside A. CAM++ (29.6 MB) and WeSpeaker ResNet34 (26.5 MB) gave the same DER on every group where both ran
(section 5.4), and CAM++ is 2.4 times faster in the same harness, so CAM++ is the pick. ERes2Net (26.5 MB) was timed (0.18 s per s,
like ResNet34) and not scored. TitaNet-small (40 MB) was downloaded and not used.

Training-data note: the weights are published under MIT and Apache-2.0, but they were trained on speech corpora with their own terms
(for example VoxCeleb for the voice prints). This is the normal situation for every speaker model on the market and I have not tried to
settle it legally. The provenance file next to the models should name the sources, as `public/models/vad/provenance.json` does.

## 3. What was built (the prototype)

`tools/diarization-spike/src/`, plain ES modules, no dependency except the onnxruntime namespace that is passed in. About 450 lines.

1. **Windows.** The cleaned 16 kHz audio is cut into 10 s windows every 5 s (the segmentation model's native size). One batch of four windows per call.
2. **Segmentation** (`segmentation-3.0`): 589 frames per window (one per 16.9 ms), 7 classes = the powerset of 3 local speakers with at most 2 at once (none, 1, 2, 3, 1+2, 1+3, 2+3). The arg-max class gives which of the 3 local speakers talk in each frame, overlap included.
3. **Voice prints** (`fbank.mjs`, CAM++): for each window and local speaker with at least 1 s of speech, the samples where only that speaker is active (all of their speech if that is under 1 s) are joined, turned into an 80-bin Kaldi log mel filterbank, mean-normalised, and sent through CAM++ (512 numbers, length-normalised). The filterbank is our own JavaScript (130 lines) and matches `torchaudio.compliance.kaldi.fbank` to 3e-4 at most (checked on 6 s of speech, 598 frames).
4. **Clustering** (`cluster.mjs`): average-linkage agglomerative clustering on cosine distance (nearest-neighbour chain, O(n^2)), cut at a distance threshold (**0.6** for float32 models, chosen on the dev half only; 0.55 with the recommended int8 voice prints, section 5.7) or at the number of speakers the visitor chose. A cluster with under 4 s of voice-print speech is merged into the nearest one.
5. **Timeline.** Every window votes: in each frame the number of speakers is the rounded average of the windows' counts, and the clusters with the highest votes fill those places (pyannote's rule). Gaps under 0.3 s are joined, turns under 0.2 s dropped. Overlap comes out as two speakers active at once.

Stage 1 (neural) does not depend on stage 2 (clustering). The voice prints of one hour are about 1,600 x 512 numbers (3 MB), so the page can keep
them and re-cluster instantly when the visitor changes "how many speakers", without running a model again.

## 4. Test set and method

Ground truth is built, not annotated. `make_dataset.py` glues real one-speaker clips into conversations with known turns. The reference
speech spans come from the engine's own Silero VAD (faster-whisper) run on each clip, so a clip's leading and trailing silence is not
counted. All audio goes through the engine's own clean-up chain first (`engine/audio/cleanup.ts` bundled with esbuild: high-pass 70 Hz,
low-pass 7.8 kHz, dynaudnorm), exactly what Whisper and the VAD are given. That mattered: raw FLEURS clips can be as quiet as 59 dB below full scale and the first
run on them missed whole speakers; after the clean-up they are found.

| Set | Source | Conversations | Speakers per conversation | Minutes | Note |
|---|---|---|---|---|---|
| `libri` dev | Mini LibriSpeech dev-clean-2 (26 speakers, speaker ids in the file names), the 13 speakers of the first half | 20 | 1, 2, 3, 4 | 50 | used to choose the clustering threshold, nothing else |
| `libri` test | the other 13 speakers | 34 (28 of 2 to 4, 6 single) | 1 to 4 | 92 | never used for tuning. Same-gender and mixed pairs. Turns of 1 to 2 utterances (about 5 to 25 s), pauses 0.2 to 1 s |
| `libri` overlap and interjection | test speakers | 8 + 8 | 2 | 2.5 + 2.7 | 1.2 s of speaker B mixed into speaker A's speech; and a 0.8 s "yeah" between two parts of A's sentence |
| `fleurs` | FLEURS test clips: English (12 pairs), Hindi (6 pairs), Tamil (6 pairs), Spanish (8 triples), English+Spanish four (4), overlap (6), interjection (6) | 48 | 2, 3, 4 | 22 | one clip per person, cut at its own pauses into 3 parts so the speakers alternate A B A B A B. "Different person" = two recordings of the same sentence (FLEURS records each sentence from several people; the metadata has no speaker id, so this is an assumption) or clips from different languages. |

Mini LibriSpeech is CC BY 4.0 and was downloaded from the OpenSLR mirror at ELDA; FLEURS from `D:/New folder/data/fleurs`. Neither is committed.

**Score.** Diarization error rate (DER) = (missed speech + false alarm + confusion between speakers) / reference speech, 10 ms frames, one-to-one speaker
mapping chosen by the Hungarian method per conversation, overlap counted. Headline numbers use the usual **0.25 s collar** (errors within a quarter of a second of a true turn
boundary are forgiven); the strict figure with no collar is in the tables too. "Right speaker" is the share of true speech that carries the correct label. Speaker count is "right" when the number of speakers found equals the true one.

What this test does **not** contain: natural conversation (interruptions, laughter, backchannels, long overlaps), room echo, phone-line audio, music, more than 4 people,
conversations longer than 4 minutes, and any language other than English, Hindi, Tamil and Spanish.

## 5. Results

### 5.1 Clustering threshold, chosen on the dev half only (CAM++, Libri dev, 20 conversations)

| cosine distance cut | DER % | speaker count right | too many | too few |
|---|---|---|---|---|
| 0.40 | 5.3 | 14/20 | 6 | 0 |
| 0.50 | 3.1 | 18/20 | 2 | 0 |
| 0.55 | 2.9 | 19/20 | 1 | 0 |
| **0.60** | **2.8** | **20/20** | 0 | 0 |
| 0.65 | 4.9 | 19/20 | 0 | 1 |
| 0.70 | 4.9 | 19/20 | 0 | 1 |
| 0.80 | 14.2 | 14/20 | 0 | 6 |
| count given | 2.8 | 20/20 | | |

The good range is narrow (0.55 to 0.60) and it is not the best range for every corpus (FLEURS prefers lower, table 5.3). That is why the page needs the "how many speakers?" control.

### 5.2 Held-out Libri test (13 speakers not used for tuning), float32 models, cut 0.60, count found automatically

| Kind | Conversations | Minutes | DER % (0.25 s collar) | miss | false alarm | confusion | right speaker % | DER % without collar | count right |
|---|---|---|---|---|---|---|---|---|---|
| 2 speakers | 12 | 31.6 | **2.2** | 0.8 | 0.2 | 1.2 | 98.1 | 7.3 | 12/12 |
| 3 speakers | 8 | 25.5 | **3.8** | 0.7 | 0.4 | 2.8 | 96.6 | 9.7 | 8/8 |
| 4 speakers | 8 | 30.1 | **3.4** | 0.8 | 0.2 | 2.4 | 96.9 | 8.5 | 8/8 |
| **all of 2 to 4** | **28** | **87.2** | **3.1** | | | | **97.2** | | **28/28** |
| 1 speaker (false-split check) | 6 (+4 dev) | 5.0 (+3.0) | 0.8 | 0.7 | 0.1 | 0 | 99.3 | 6.9 | 6/6 (+4/4) |
| overlap (1.2 s, count found) | 8 | 2.5 | 11.6 | 3.2 | 0.1 | 8.3 | 88.5 | 22.5 | 3/8 |
| overlap (count given) | 8 | 2.5 | **5.7** | 1.7 | 0.2 | 3.8 | 94.5 | 14.8 | 7/8 |
| 0.8 s interjection (count found) | 8 | 2.7 | 7.8 | 1.0 | 0 | 6.8 | 92.2 | 14.6 | 5/8 |
| 0.8 s interjection (count given) | 8 | 2.7 | **3.8** | 1.0 | 0 | 2.7 | 96.2 | 10.1 | 8/8 |

The 2 to 4 speaker rows are the same with the count given (a clustering stage that is already right does not change). The dev half scored 2.9% over 47 minutes
(0.9 / 3.3 / 4.9% for 2 / 3 / 4 speakers), so tuning did not flatter the test.
Without the collar the error is 7 to 10%: turn boundaries are usually within a quarter of a second, not within a frame. Short interjections and overlap are where the count is
easily wrong when it is guessed; a visitor who sets the count gets the numbers in the bold rows.

### 5.3 FLEURS (short, noisy, crowd-recorded; 36 conversations of 2 to 4 speakers, 18 minutes)

| Group | Conversations | DER % count found (0.60) | count right | DER % count given | right speaker % (given) |
|---|---|---|---|---|---|
| English, mixed-gender pairs | 6 | 1.5 | 6/6 | 1.5 | |
| English, **same-gender** pairs | 6 | **33.3** | 2/6 | **9.2** | |
| Hindi pairs | 6 | 8.2 | 5/6 | 6.3 | |
| Tamil pairs | 6 | 0.0 | 6/6 | 0.0 | |
| Spanish, 3 speakers | 8 | 23.0 | 4/8 | 10.1 | 89.9 |
| English + Spanish, 4 speakers | 4 | 17.9 | 2/4 | 14.0 | 86.3 |
| **all 36** | 36 | **14.5** | | **7.4** | 85.7 found / **92.8 given** |
| overlap (1.2 s), 6 | 6 | 12.8 | 4/6 | 6.5 | 94.3 |
| 0.8 s interjection, 6 | 6 | 1.5 | 6/6 | 1.5 | 99.1 |

The failures are specific: two people of the same sex reading the same sentence in a 20 second clip (33% when the count is guessed, 9% when given), and 3 to 4 voices with
only 8 to 12 s of speech each. Each person here has about 8 to 12 seconds of audio, against one to two minutes per person in the Libri conversations, and the crowd-recorded clips vary in level and quality (some were far quieter than the cleaning could fully correct).
Tamil and Hindi did as well as English (small samples of 6). The clustering threshold that is best for Libri (0.60) is not the best for FLEURS (over all 48 FLEURS conversations 0.35 to 0.55 give 11.7% instead of 13.1% at 0.60), which is expected when two corpora differ in recording quality.

### 5.4 Which voice-print model

| Group | CAM++ (29.6 MB) | WeSpeaker ResNet34 (26.5 MB) |
|---|---|---|
| FLEURS, 36 conversations, count found / given | 14.5 / 7.4 | 14.5 / 7.3 |
| FLEURS English same-gender pairs, found / given | 33.3 / 9.2 | 33.3 / 8.7 |
| Libri dev, 2 speakers, 8 conversations | 0.9 | 0.9 |
| Compute per second of audio, Node, 4 threads, one 158 s conversation | 0.085 | 0.209 |

No measurable quality difference on this data and a 2.4 times speed difference, so CAM++. (ResNet34 was not run on the Libri test half; it is the
standard model of pyannote 3.1, so it is a safe fallback with the same licence class.)

### 5.5 Check against the reference implementation

The official sherpa-onnx WebAssembly build (same segmentation model and WeSpeaker ResNet34, its own clustering, window step 5 s, single thread) on the 12 English FLEURS pairs:

| | DER % count given | DER % count found | count right (found) |
|---|---|---|---|
| sherpa-onnx WASM 2.0.3 | 3.6 | 19.0 | 7/12 |
| our prototype, same voice-print model | 4.9 | 16.6 | 8/12 |

The two agree within noise on a small sample and fail in the same place (the same-gender pairs), so the error is a property of the data and the method, not a bug in the port.

### 5.6 What a visitor sees: word-level labels on a real transcript

Whisper small (faster-whisper, word timestamps, the engine's cleaned audio) was run on 10 test conversations; every word took the speaker whose turn overlaps it most, and was compared with the known speaker at the word's midpoint (words in overlap skipped).

| Conversations | Words scored | Right speaker, label per word | Right speaker, label per line (majority of the line) |
|---|---|---|---|
| Libri test: 3 of 2 speakers, 2 of 3, 1 of 4 | 2,665 | 97.9% | **98.7%** |
| FLEURS English, 2 mixed-gender pairs | 83 | 100% | 100% |
| FLEURS English, 1 same-gender pair (the two voices were merged into one speaker) | 36 | 50% | 50% |
| FLEURS Hindi, 1 pair (the two voices were merged into one speaker) | 28 | 64.3% | 64.3% |
| **all 10** | 2,812 | 97.0% | 97.8% |

Two things follow. When the speaker count is right, about 98 words in 100 carry the right name. And **labelling per line was not worse than per word** (it was slightly better): word times from Whisper are only good to a few tenths of a second near a turn
change, and the majority vote over a line smooths that. So the default should be per line, with line splitting only as a later refinement that has to be measured first. The two bad cases are both wrong speaker counts (two voices merged into one), not boundary errors. (In these glued conversations the pauses between turns are
0.2 to 1 s, so Whisper's lines mostly follow the turns; fast real exchanges ("Yes." "Right.") are not covered.)

### 5.7 int8 versus float32

Dynamic int8 quantisation (`quantize.py`, onnxruntime, weights uint8) shrinks segmentation 5.99 to 1.54 MB and CAM++ 29.6 to 8.93 MB. Three combinations, on the Libri dev half (20 conversations) and all 48 FLEURS conversations:

| Configuration | Download | Libri dev, count given | Libri dev, count found (best cut) | FLEURS, count given | FLEURS, count found (cut 0.5 / 0.6) |
|---|---|---|---|---|---|
| float32 both (reference) | 35.6 MB | 2.8 | 2.8 (0.60) | 6.7 | 11.7 / 13.1 |
| **float32 segmentation + int8 CAM++ (recommended)** | **14.9 MB** | **2.6** | 2.8 (0.50 to 0.55) | **6.7** | 11.7 / 13.8 |
| int8 both | 10.5 MB | 4.0 | 4.1 (0.50 to 0.55) | 11.0 | 17.0 / 20.2 |

(DER %, 0.25 s collar.) The int8 voice-print model costs nothing measurable. The int8 segmentation model doubles the missed speech (0.7 to 1.4% on dev, 1.5 to 3.7% on FLEURS) and loses about 4 points on FLEURS, so keep that one in float32. With the int8
voice prints the best cut on dev moves from 0.60 to 0.50 to 0.55 (at 0.60 the dev half gets 4.1%, with one conversation split and one merged), so the production threshold has to be re-tuned with the final files; I would start at 0.55.
**Held-out Libri test half with the recommended configuration** (float32 segmentation + int8 CAM++, cut 0.55 chosen on dev, 28 conversations, 87 minutes): DER **3.2%** (2 speakers 2.2, 3 speakers 3.8, 4 speakers 3.8), right-speaker share 97.0%, 8.6% without the collar, speaker count right in 27 of 28 (one 2-speaker conversation was split into 3; with the count given 28 of 28 and the same 3.2%).
The all-float32 reference gave 3.1% and 28 of 28 (5.2). At cut 0.60 the recommended configuration is worse (4.0%, one 4-speaker conversation merged), which is the sensitivity to the cut that the "how many speakers?" control covers.

## 6. Speed, memory and size

Chrome 157 (headless, `channel: 'chrome'`), module Worker, onnxruntime-web 1.31.0-dev.20260914 WASM execution provider, **one thread** because the page is not cross-origin isolated (ads cannot load
on an isolated page; `ARCHITECTURE.md`: "No cross-origin isolation anywhere"). Two conversations, 301.7 s of audio, window step 5 s. Ryzen 7 with 16 threads, shared with other jobs (timings carry about +-30% noise).

| Configuration | Compute for 301.7 s | per s of audio | segmentation | voice prints | filterbank | Chrome working set, all processes (idle: 503 MB) |
|---|---|---|---|---|---|---|
| float32 models (35.6 MB) | 53.1 s | **0.176** | 12.7 s | 38.9 s | 1.5 s | 913 MB peak |
| **float32 segmentation + int8 CAM++ (14.9 MB, recommended)** | 40.2 s | **0.133** | 10.9 s | 28.0 s | 1.2 s | 767 MB peak |
| int8 for both (10.5 MB, not recommended) | 28.9 s | 0.096 | 7.8 s | 20.0 s | 1.0 s | 786 MB peak |
| int8 for both, voice-print audio capped at 6 s | 36.6 s | 0.121 | 8.6 s | 26.8 s | 1.2 s | 770 MB peak (no gain measured; load noise) |

* Model load: segmentation 0.38 to 0.40 s, CAM++ 0.54 to 0.63 s (from localhost, so the network is not in it).
* Node with 4 WASM threads over all 118 conversations (169 minutes of audio): 721 s, 0.071 s per s (segmentation 158 s, voice prints 507 s, filterbank 55 s, 2,925 voice prints in 1,975 windows).
* So one hour of audio is about 8 minutes of compute on this PC in the recommended configuration (6 to 11 minutes across the three). The model load times and the voice-print time in the recommended run were up to 40% higher than in the earlier int8 run because other jobs were running, which is the size of the noise. A typical laptop is slower; plan for the progress bar, Cancel and a "this can take a while" note, and offer
  it after the transcript so the visitor can read the text meanwhile.
* Clustering is cheap: 300 voice prints 61 ms, 800 in 0.34 s, 1,600 (about 1 hour) 1.8 s, 3,200 (about 2 hours) 10 s, matrix 20 MB for 1,600. Re-clustering after the visitor changes the count is instant.
* Not measured: WebGPU (the VAD report found wrong results on WebGPU for a small recurrent model, and segmentation-3.0 contains a 4-layer BiLSTM, so keep `['wasm']` until someone checks), Safari and Firefox, phones, low-memory (4 GB) devices, files over 4 minutes in the browser.

## 7. Decision

**GO**, in this shape:

1. Button on the finished transcript page, not part of the main transcription flow, so nothing is slower or larger for visitors who do not use it.
2. Segmentation in float32 plus CAM++ in int8, 14.9 MB, downloaded on first use with the resumable downloader and kept in the browser cache, SHA-256 pinned.
3. A "How many people are speaking?" control (Auto, 2, 3, 4) that re-labels instantly from the stored voice prints. The detected number is shown ("Found 3 speakers") so a wrong guess is obvious and one click away from fixing.
4. A one-click way to change the speaker of a line, and renaming ("Speaker 1" becomes "Priya"). The labels are a convenience, not a record: the page says so.
5. Wording: "works best with two to four people, one at a time, clear audio"; never "accurate" or a percentage.

What would turn this into NO-GO: a field check on 3 to 5 real recordings from the owner (an interview, a podcast, a meeting) showing a DER above about 25% or a wrong count in most of them. Nothing in the licences, size or speed blocks it.

## 8. Integration plan

### 8.1 Files

| Where | What |
|---|---|
| `frontend/src/app/engine/diarize/` (new, pure TypeScript, no Angular) | `fbank.ts`, `segmentation.ts` (windows, powerset decode), `embedding.ts`, `cluster.ts`, `timeline.ts`, `assign.ts`, `diarizer.ts`, `index.ts`, `README.md`, specs. A straight port of `tools/diarization-spike/src/`. |
| `frontend/public/models/diarization/` (new) | `segmentation-3.0.onnx` (5,992,913 B, sha256 `220ad67c...1079`), `campplus-en-voxceleb.int8.onnx` (8,928,646 B, sha256 `01724a67...da96`), `provenance.json` (URLs, sha256, the training-data note), `LICENSE-pyannote-MIT.txt`, `LICENSE-3d-speaker-Apache-2.0.txt`. Same pattern as `public/models/vad/`. Total 14.9 MB, each file well under the 25 MiB Pages limit. Not precached. |
| `engine/worker/protocol.ts`, new `engine/worker/diarize-pipeline.ts`, `worker-core.ts`, `worker-client.ts` | New request `{ op: 'diarize', id, jobId, options: { speakers: number or null } }`; events `phase` ('diarizing', progress, eta), `speakers { turns, analysis }`, `result`. Decodes the stored source file again through the same clean-up chain (it is in IndexedDB: `session-store getMedia`), then runs the diarizer window by window from a streaming read, so low-memory mode works. Cooperative cancel between windows (about 0.1 s), same hard-cancel rule. |
| `engine/models/` | `diarization` entry in the catalog (two files, sizes, sha256), `ensureDiarization()` using `resumable-download.ts`, quota check, "delete downloaded models" removes it too. |
| `core/models.ts` | `Segment.speaker?: number` (1-based), `Job.speakers?: { id: number; name: string }[]`. Optional, so the server shapes and every existing golden stay valid (the in-browser edition already extends the shapes, for example the `'docx'` export). |
| `engine/session/` | Store `speakers`, a compact turn list and the voice-print analysis (about 5 MB per hour: 1,600 voice prints of 512 numbers plus the window activity) with the job, so re-counting and renaming survive a reload. Database version 1 to 2 (new optional fields only). |
| `engine/export/*` | A `speakers` option on `render()`: TXT, plain and Markdown start a paragraph at each speaker change and prefix `Name: `; SRT prefixes `Name: ` and the cue builder splits a cue at a speaker change; VTT uses the voice tag `<v Name>`; JSON carries `speaker`; DOCX and PDF set the name in bold at the start of the paragraph. **Default output is byte-identical to today**, so the parity goldens against the Python server do not change. |
| `features/job/transcript.ts/.html/.scss` | The button and panel (section 8.3), a speaker chip per line, line-level correction. |
| `i18n` | About 30 new keys (button, panel, states, errors, "Speaker {n}", the honest-limits note) through `scripts/extract-i18n.mjs` into the 15 language dictionaries. |
| `docs/in-browser/LICENCES.md`, `engine/models/licences.ts`, the licences page | Add the two models with licence names and links. |

### 8.2 Engine API (sketch)

```ts
const d = await Diarizer.create({ ort, segmentation: bytes1, embedding: bytes2 });          // WASM EP, canary self-test like selfTest()
const analysis = await d.analyse(source, { signal, onProgress });                          // source: 16 kHz audio reader; windows of 10 s, step 5 s
const turns = d.cluster(analysis, { speakers: null /* auto */ | 2 | 3 | 4 });             // instant; { start, end, speaker }[]
const labelled = assignSpeakers(segments, turns);                                          // see 8.4
```

`analysis` is plain data (window activity bytes and Float32 voice prints) and goes into the session store.

### 8.3 UI on the transcript page

* After a job is done: a quiet secondary button "Label speakers" next to the export buttons, with the size ("about 15 MB, downloaded once") and "stays on your device".
* Panel while running: step names (Download, Listen, Group voices), a progress bar with an estimate, Cancel. **No ad unit on this panel or near Cancel** (AdSense policy rule in the project memory: ads only on information pages and the finished transcript).
* Result: "Found 3 speakers" with a selector (Auto, 2, 3, 4); each line shows a small coloured chip with the name, in colour and in text (not colour only); click a chip to move the line to another speaker, or rename a speaker everywhere.
* Exports use the names. A reload keeps everything.
* Offered only up to a duration limit to be set after measuring on a mid-range laptop (not measured here), and not on very low-memory devices; a clear message says why.

### 8.4 Word or line level

Measured in 5.6: label **per line** by default (the speaker whose turns cover most of the line), which was as good as or better than labelling per word. With word timing, a segment that clearly holds two speakers (each side at
least 2 words and about 1 s) can be split into two lines; that rule was not measured and should be tried on real exchanges before it is switched on. Without word timing (models with no timestamped build, edited lines) only the per-line rule is possible, which is the same code path.
Edits: the label belongs to the line (`Segment.speaker`), so editing the text keeps it; deleting or splitting a line follows the existing edit rules.

### 8.5 Tests

* Unit: filterbank against torchaudio goldens (max difference 3e-4); powerset decode; linkage and cut against `scipy.cluster.hierarchy.linkage(method='average', metric='cosine')` on seeded data; timeline stitching on recorded window activities; assignment rules incl. splitting; export outputs with and without speakers (default unchanged).
* Fake-ORT spec like `silero.spec.ts` (the session is called with the right shapes, batch of 4, abort).
* Golden end-to-end: three short conversations from this spike (a few hundred KB) with the expected turns, checked in headless Chrome by the spike harness (`run-browser.mjs`), as the VAD track did. A regression gate: DER under 5% on Libri-test conversations 00 to 02.
* Session store migration test, worker protocol test, an i18n key completeness spec (the existing ones cover it).
* About 150 to 200 new tests on top of today's 4,100+.

### 8.6 Size, privacy, ads

* First page load: +0 bytes. Code about 8 to 10 KB gzipped, loaded lazily with the button.
* On demand: 14.9 MB once. The two files come from our own origin (same as the VAD model), no third party, no account.
* Privacy: all computation in the visitor's browser; the audio is not sent anywhere. Only the `browser` wording variants may say that (the page validator enforces it).
* The feature is useful for visitors; it will not by itself change an AdSense review. It adds no ad placement.

### 8.7 ETA (working days)

| Step | Days |
|---|---|
| Day 0: field check on 3 to 5 real recordings supplied by the owner, using this spike's harness | 0.5 |
| Engine port to TypeScript with goldens and unit tests | 3 |
| Worker pipeline, model download, session store, cancel, long files, low memory | 1.5 |
| UI, speaker chips, rename, correction, exports (7 formats), i18n strings | 2.5 |
| Browser QA (Chrome, Firefox, Safari), 1 hour file, docs, licences page | 1.5 |
| **Total** | **8 to 9** |

## 9. Risks

1. **Real audio is harder than the test audio.** Interviews on a phone line, rooms with echo, laughter, people talking over each other and music all lower the score. The read-speech DER of 3% is a best case; the FLEURS 7 to 15% is closer to a poor recording. Mitigation: the beta wording, the speaker-count control, line correction, and the day-0 field check.
2. **Wrong speaker count when the guess is wrong** (two similar voices merged, one voice split). Mitigation: show the found count; instant re-count.
3. **Overlap.** Overlapped words get one speaker (or two chips during the overlap in the timeline, one in the transcript), and Whisper itself transcribes simultaneous speech badly.
4. **Speed on weak devices.** About 8 minutes per hour on this PC in the recommended configuration; a phone may be several times slower. Needs the progress bar, Cancel, a duration limit and a message, as for Whisper.
5. **More than 4 speakers.** The method supports it (clustering is not limited to 4) but the segmentation model sees at most 3 at once, and nothing above 4 was tested.
6. **Languages.** Voice prints are language-independent in principle; the CAM++ model here was trained on VoxCeleb (mostly English). Hindi and Tamil worked in small tests (6 pairs each). A Chinese-trained CAM++ exists if needed. Arabic, Japanese, etc. were not tested.
7. **Licences and provenance.** MIT and Apache-2.0 weights, no gating on the files we would host; keep the licence texts, record the sources and sha256 in `provenance.json`; the training-data caveat in section 2 applies.
8. **Trust.** A wrong "Speaker 2" on a line is visible. Keep it opt-in, easy to correct, and never claim accuracy.
9. **Dependence on onnxruntime-web internals.** Same runtime as the engine; the int8 CAM++ model uses the quantised operators of the pinned build (checked to load and run in Chrome 157 and Node); re-check after any onnxruntime-web upgrade.

## 10. What was not done

* No real meeting, phone, podcast or video-call audio. No AMI, DIHARD or VoxConverse (large, separate terms).
* No Safari, Firefox, mobile or WebGPU measurement.
* No more than 4 speakers, no conversations over 4 minutes in the browser (the Node runs covered up to 4 minutes).
* The recommended configuration (float32 segmentation + int8 CAM++) was scored on Libri dev, Libri test (2 to 4 speakers) and FLEURS, but not on the overlap and interjection sets or the single-speaker sets (those are float32 results); ResNet34 and the sherpa reference ran on subsets (section 5.4 and 5.5).
* The word-level test used one Whisper size (small) and 10 conversations (section 5.6).
* The timings were taken on a shared machine.

## 11. Reproduce

All in `tools/diarization-spike/` (git-ignored: `work/`, `node_modules/`).

```
npm install                                      # onnxruntime-web 1.31.0-dev.20260914-8d85527a0 (the engine's pin), playwright-core 1.49
# models into work/dl/: see the URLs and sha256 in section 12
python make_dataset.py fleurs ; python make_dataset.py libri     # needs numpy, soundfile, scipy, faster-whisper (the evaluation venv)
node prep-clean.mjs                              # the engine's clean-up chain over every conversation (needs work/bundle/cleanup.mjs: esbuild of engine/audio/cleanup.ts)
node run-node.mjs --emb campplus --step 5 --threads 4 --out work/results/campplus-s5     # stage 1 cached in work/stage1/, all clustering settings
python sweep.py work/results/campplus-s5 dataset=libri split=dev                          # threshold table
python score.py work/results/campplus-s5 --setting t0.6 --by kind                         # DER tables
node run-browser.mjs --emb campplus --conv li-test-two-00,li-test-two-01 --step 5         # headless Chrome, 1 thread, memory
python word_level.py work/results/campplus-s5 t0.6 li-test-two-00 ...                    # word-level labels with faster-whisper small
node run-sherpa.mjs --emb wespeaker_resnet34.onnx --shift 0.5 --out work/results/sherpa-wespeaker --only fl-en2   # reference
```

## 12. Sources and checksums

| File | Source | Bytes | sha256 |
|---|---|---|---|
| `sherpa-onnx-pyannote-segmentation-3-0.tar.bz2` (`model.onnx`, `model.int8.onnx`, `LICENSE` MIT) | `github.com/k2-fsa/sherpa-onnx/releases/download/speaker-segmentation-models/` | 6,958,444 (model.onnx 5,992,913; model.int8.onnx 1,540,506) | `model.onnx` `220ad67ca923bef2fa91f2390c786097bf305bceb5e261d4af67b38e938e1079`, `model.int8.onnx` `d582f4b4c6b48205de7e0643c57df0df5615a3c176189be3fc461e9d18827b5d` (computed here; the project publishes no checksum for it) |
| `3dspeaker_speech_campplus_sv_en_voxceleb_16k.onnx` | `.../releases/download/speaker-recongition-models/` (from ModelScope `iic/speech_campplus_sv_en_voxceleb_16k`, Apache-2.0) | 29,596,979 | `98daf9bcf1c8abf3db374fec4c27a5eda7c58705bb3f180d057b085a72a88bb5` (matches the project's `checksum.txt`) |
| `wespeaker_en_voxceleb_resnet34.onnx` | same release (WeSpeaker, Apache-2.0) | 26,534,365 | `5ef208a9da1453335308a6b6f4e6dfbd7e183a38b604de0a57664f45d257fe94` |
| `3dspeaker_speech_eres2net_sv_en_voxceleb_16k.onnx` | same release | 26,485,264 | `c4947caf150b8502fdd75bbe4089b971ab1ec42e90ee3ba547faca2cde44d9ee` |
| `nemo_en_titanet_small.onnx` | same release | 40,257,283 | `ad4a1802485d8b34c722d2a9d04249662f2ece5d28a7a039063ca22f515a789e` |
| `campplus_en.int8.onnx`, `wespeaker_resnet34.int8.onnx` | made here with `quantize.py` (onnxruntime dynamic quantisation, weights uint8) | 8,928,646 and 6,696,701 | `01724a6712703345e0c8a9193b2993d6c9bb5c8f77ee65e218030b9a2d12da96` and `721f819ac156a31b9a4c107e5703741d04f8b0659cb248143c577312eecb5cae` (a re-quantisation may differ; ship the exact file that was scored) |
| `sherpa-onnx` npm 2.0.3 | `registry.npmjs.org` | 15,916,475 unpacked | |

Hugging Face metadata read on 2026-11-24: `pyannote/segmentation-3.0` gated auto, MIT; `onnx-community/pyannote-segmentation-3.0` ungated, MIT (int8 file 1,542,304 B); `Wespeaker/wespeaker-voxceleb-resnet34` ungated, Apache-2.0;
`nvidia/diar_streaming_sortformer_4spk-v2` ungated, CC-BY-4.0, 471 MB; `Revai/reverb-diarization-v1` gated auto, Rev Model Non-Production License; `BUT-FIT/diarizen-*` CC-BY-NC-4.0; `pyannote/speaker-diarization-community-1` gated auto, CC-BY-4.0.
