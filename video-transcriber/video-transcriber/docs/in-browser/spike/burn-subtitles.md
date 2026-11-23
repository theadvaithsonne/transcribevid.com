# Burning subtitles into the video, in the visitor's browser: decision and measurements

Task: after a transcript is finished, a visitor who dropped a video can press "Burn into video" and download a copy with the
subtitles drawn on it. Free, no watermark, no upload, no account. Written 2026-11-23 on the owner's PC (Windows 11, Chrome
157, AMD Ryzen 7 7730U, Radeon iGPU, 15 GB). Everything below was measured here, in headless Chrome driven over the DevTools
protocol; nothing is a vendor claim.

## Decision

**Option B, with the library the site already ships: mediabunny 1.62.1 (`Conversion` with a per-frame `process` callback).**
The video is decoded with WebCodecs, each frame gets the caption drawn on it by the browser's own text engine, and the frame
is encoded again with WebCodecs. The audio is not touched: its packets are copied into the new file. No new dependency, no
download, no font file, no server.

Why not the others, in one line each:

* **A (canvas + `<video>` + `MediaRecorder`)** runs in real time only (35 s of video took 35.6 s), and it put the picture
  **0.52 s behind the sound** (flash at 2.585 s, beep at 2.058 s; the source has both at 2.0 s). The file is 0.57 s longer
  than the source. A hidden tab stops its frame callbacks. There is no way to fix the delay reliably, so it fails the
  "audio kept in sync" rule.
* **C (ffmpeg.wasm with the `subtitles` filter)** works (the 0.12.10 core has libass, FreeType and FriBidi) but is slower
  than real time on 720p (44.5 s for 35 s, with the fastest x264 preset), needs the 9.3 MB converter, is GPL, and has **no
  fontconfig**: every script needs its own font file passed in by hand. The fonts that cover CJK on this PC are 13.5 to
  19.7 MB each (Korean 13.5, Japanese 13.8, Chinese 19.7); Thai is 0.4 MB. Shipping fonts for 15 interface languages and every
  Whisper language is not realistic, and a missing font silently draws empty boxes.

## Measurements

Test videos were made in Chrome with the same library: H.264 + AAC (48 kHz stereo, the fixture's speech repeated), 30 fps,
a white flash and a 1 kHz beep together at 2 s, 7 s, 12 s ... so that picture and sound can be compared. Captions in
English (two lines), Arabic, Thai, Hindi, Chinese plus Korean, and a cue with a real line break. The repository's own
fixture `passage-b-video.mp4` is **22.7 s, 160x90, 1 frame per second** (not 35 s): too small to time anything, but it is
the smallest case.

| Case | A: MediaRecorder | B: mediabunny (chosen) | C: ffmpeg.wasm |
|---|---|---|---|
| 720p 30 fps, 35 s | 35.6 s (real time); 7.2 MB; length 35.57 s | **13.5 s (78 fps, 2.6x real time)**; 2.6 MB; length 35.008 s, same as source | 44.5 s (0.79x); 5.4 MB; plus 0.3 s start |
| Picture vs sound (flash minus beep, source 2.000 vs 2.005 s) | video 0.52 s late | **identical to the source** (flashes 2, 7, 12 ... and beeps 2.005, 6.997 ... unchanged) | identical |
| Audio | re-encoded from a stream | **packets byte-identical to the source** (1,641 of 1,641) | copied |
| 1080p 30 fps, 60 s | not run | **44 to 51 s (35 to 41 fps, 0.75 to 0.85x of the clip length)**; 6.4 MB | not run |
| 1080x1920 vertical, 30 s | not run | **24 s (37 fps)**; 3.9 MB | not run |
| Fixture 160x90, 22.7 s | not run | 0.27 s | not run |
| New download | none | **none** (already in the bundle) | 9.3 MB + fonts |
| Plays | Chrome yes | Chrome yes; Windows' own media parser reads 35 s, 1280x720, 30 fps; the 1080p and vertical files decode in Chrome | Chrome yes |

More facts about B:

* **Hardware or software encoder.** Left on "no preference" Chrome picked the hardware H.264 encoder (35 to 41 fps at 1080p).
  Forcing the software encoder was faster here (70 fps) but wrote a 22 MB file instead of 6.4 MB for the same request, so the
  default is kept and the software encoder is the fallback if the hardware one throws.
* **The tab stays alive.** Longest stall of the page's own timer while burning: 24 ms (hardware encoder), 99 ms (software).
  Drawing a caption costs 0.7 to 0.9 ms per 1080p frame. With the tab hidden the timer is throttled to once a second but the
  conversion carried on: 17.2 s instead of 13.5 s.
* **Scripts.** Arabic (joined, right to left, with a Latin word at the end), Devanagari (conjuncts and vowel signs), Thai
  (no spaces), Chinese and Korean render correctly with `fillText` and the system fonts; Intl.Segmenter finds the line breaks
  for Thai and Chinese. No font file is needed. (Screenshots were looked at, not only measured.)
* **Memory.** The output is written to a file in the browser's private file system when the browser allows it (OPFS), so the
  finished video is never held in memory; if it does not, the output is built in memory and the limits are lower.
* **Cancel.** The work runs in a dedicated worker; Cancel ends the worker, which frees every decoder, encoder and buffer at
  once, and deletes the half-written file.

## Limits (what the page says before starting)

From the measurements: 1080p took about 0.8x of the clip length on this PC, 720p about 0.4x. A phone will be slower. So:

* **Longest video: 15 minutes.** At 1080p that is about 12 minutes of work on this PC; more would be a long wait with the tab
  open. The message names the length and says to cut the clip or use the SRT file in a desktop editor.
* **Largest file: 2 GB** (the file is read in slices, never loaded whole; this is a sanity bound).
* **Resolution:** the source's own size, but a picture larger than 1920x1080 (or 1080x1920) is scaled down to fit it (4K
  becomes 1080p). **Frame rate:** the source's own, frame for frame.
* **Output:** MP4 (H.264, AAC kept as is) when the browser can encode H.264; otherwise WebM (VP9 or VP8, Opus). Name
  `<original name>-subtitled.<ext>`.
* **Not offered** for audio files, and not when the page no longer holds the video (after a reload that lost it). Files the
  browser cannot decode (some HEVC, ProRes, old codecs) get a plain message, not a failure.

## What was not verified

* VLC 3.0.20 is installed but could not be driven from this session (it started and exited without playing), so a VLC
  playback test was not done; Windows' media parser and Chrome both read the files.
* Safari and Firefox were not available. WebCodecs encoders exist in recent versions of both; the code checks support before
  offering the button and says so when it is missing.
* Phones were not measured.
* The ffmpeg.wasm run used Arial (a Latin font) because that is the one font that was needed to measure speed.
