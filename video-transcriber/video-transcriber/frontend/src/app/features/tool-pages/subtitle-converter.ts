import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { saveFile } from '../../core/save-file';
import { convertSubtitles, SubtitleOutput } from './convert-subtitles';

const SAMPLE = '1\n00:00:01,000 --> 00:00:03,500\nWelcome to the editing room.\n\n2\n00:00:04,000 --> 00:00:07,000\nThe captions start after the title card.';
const MAX_BYTES = 2 * 1024 * 1024;
const MIME = { vtt: 'text/vtt', srt: 'application/x-subrip', txt: 'text/plain' };

@Component({
  selector: 'app-subtitle-converter',
  imports: [RouterLink],
  template: `
    <div class="page-doc">
      <article class="doc converter">
        <h1 class="page-title">SRT and WebVTT subtitle converter</h1>
        <p class="lede">Convert SRT to VTT or VTT to SRT, shift subtitle timing, or save the caption text. Your file is processed in this browser.</p>

        <div class="panel">
          <label for="caption-file">Choose an SRT or VTT file (up to 2 MiB)</label>
          <input id="caption-file" type="file" accept=".srt,.vtt" [disabled]="reading()" (change)="loadFile($event)" />
          <button type="button" class="btn ghost" [disabled]="reading()" (click)="loadSample()">Load sample captions</button>
          <label for="caption-input">Or paste subtitle text</label>
          <textarea id="caption-input" rows="8" [maxLength]="maxBytes" [disabled]="reading()" [value]="source()" (input)="edit($event)"></textarea>
          <div class="options">
            <label>Output format
              <select #formatInput [value]="format()" (change)="setFormat(formatInput.value)">
                <option value="vtt">WebVTT (.vtt)</option>
                <option value="srt">SubRip (.srt)</option>
                <option value="txt">Caption text (.txt)</option>
              </select>
            </label>
            <label>Shift by seconds
              <input #offsetInput type="number" step="0.001" [value]="offset()" (input)="offset.set(offsetInput.value)" />
            </label>
          </div>
          <p>Positive values move captions later. Negative values move them earlier.</p>
          @if (fileError()) { <p role="alert">{{ fileError() }}</p> }
          @if (result().error; as error) { <p role="alert">{{ error }}</p> }
        </div>

        @if (result().value; as converted) {
          <section aria-labelledby="result-title" class="panel">
            <h2 id="result-title">Converted captions</h2>
            <p role="status">{{ converted.count }} cues ready. @if (converted.skipped) { {{ converted.skipped }} moved before the start and were removed. }</p>
            @if (converted.omittedMetadata) { <p>Some WebVTT identifiers, styling, comments, or layout settings were omitted. Keep your original file if you need those features.</p> }
            <button type="button" class="btn primary" (click)="download(converted.text)">Download {{ format().toUpperCase() }}</button>
            <label for="caption-result">Output preview</label>
            <textarea id="caption-result" rows="8" readonly [value]="converted.text"></textarea>
          </section>
        }

        <h2>Which format should I use?</h2>
        <p>WebVTT works with the HTML video track element. SRT is a common choice when a video editor requests SubRip. TXT separates the cue text into paragraphs for reading or copying. It removes timing, and any markup in the caption text stays literal.</p>
        <h2>Check the timing before publishing</h2>
        <p>If a title card adds two seconds before the first speaker, enter 2 to shift all cues later. If captions start a second late, enter −1. Check the beginning and end of the video. A constant offset does not correct timing that drifts over the course of a recording.</p>
        <p>When shifting earlier, cues that finish at or before zero are dropped. Cues that cross zero begin at zero. The tool keeps cue order and line breaks. It expects valid UTF-8 text and does not translate captions, recognize speech, or embed subtitles in a video.</p>
        <p><a routerLink="/guides/srt-vs-vtt">Compare SRT and WebVTT</a> · <a routerLink="/">Create a transcript from a video</a></p>
      </article>
    </div>
  `,
  styles: `
    .converter { max-width: 880px; margin-inline: auto; }
    .panel { display: grid; gap: 12px; margin-block: 24px; padding: 20px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-md); }
    .panel > * { min-width: 0; }
    .panel h2, .panel p { margin: 0; }
    .panel button { justify-self: start; }
    .options { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 12px; }
    .options label { display: grid; gap: 6px; }
    textarea, select, input[type=number] { width: 100%; padding: 10px; color: var(--text); background: var(--surface); border: 1px solid var(--line-strong); border-radius: var(--r-sm); font: inherit; }
    textarea { resize: vertical; font-family: monospace; }
  `,
})
export class SubtitleConverterPage {
  readonly source = signal('');
  readonly filename = signal('captions');
  readonly format = signal<SubtitleOutput>('vtt');
  readonly offset = signal('0');
  readonly fileError = signal('');
  readonly reading = signal(false);
  readonly maxBytes = MAX_BYTES;

  readonly result = computed(() => {
    const text = this.source();
    if (!text.trim() || this.reading()) return {};
    try {
      return { value: convertSubtitles(text, this.format(), Math.round(Number(this.offset()) * 1000)) };
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Could not convert these captions.' };
    }
  });

  setFormat(value: string) {
    if (value === 'srt' || value === 'vtt' || value === 'txt') this.format.set(value);
  }

  loadSample() {
    this.fileError.set('');
    this.filename.set('sample-captions');
    this.source.set(SAMPLE);
  }

  edit(event: Event) {
    this.fileError.set('');
    this.source.set((event.target as HTMLTextAreaElement).value);
  }

  async loadFile(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    this.source.set('');
    this.fileError.set('');
    if (file.size > MAX_BYTES) {
      this.fileError.set('Choose a subtitle file no larger than 2 MiB.');
      return;
    }
    this.reading.set(true);
    try {
      const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
      if (!text.trim()) {
        this.fileError.set('The selected subtitle file is empty.');
        return;
      }
      this.filename.set(file.name.replace(/\.(srt|vtt)$/i, '') || 'captions');
      this.source.set(text);
    } catch {
      this.fileError.set('Could not read this file as UTF-8 text.');
    } finally {
      this.reading.set(false);
    }
  }

  download(text: string) {
    const format = this.format();
    saveFile(new Blob([text], { type: `${MIME[format]};charset=utf-8` }), `${this.filename()}-converted.${format}`);
  }
}
