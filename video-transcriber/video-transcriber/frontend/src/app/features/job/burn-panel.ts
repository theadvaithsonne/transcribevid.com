import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  InjectionToken,
  afterNextRender,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { saveFile } from '../../core/save-file';
import { fmtBytesShort, fmtEta, fmtTime } from '../../core/format';
import { Segment } from '../../core/models';
import { ToastService } from '../../core/toast.service';
import { BurnClient, BurnRun } from '../../engine/burn/burn-client';
import { drawCaption } from '../../engine/burn/burn-draw';
import { cueAt } from '../../engine/burn/burn-layout';
import { MAX_DURATION_SECONDS, MAX_FILE_BYTES } from '../../engine/burn/burn-limits';
import { BurnError, BurnCue, BurnFacts, BurnPosition, BurnProblem, BurnProgress, BurnResult, BurnSize, BurnStyle } from '../../engine/burn/burn-types';
import { buildCues } from '../../engine/export/cues';
import { I18nService } from '../../i18n/i18n.service';
import { TPipe } from '../../i18n/t.pipe';

/** The page makes its burner through this, so a spec can give it a fake (a real one needs WebCodecs and a worker). */
export const BURN_CLIENT = new InjectionToken<() => BurnClient>('BURN_CLIENT', { providedIn: 'root', factory: () => () => new BurnClient() });

type Phase = 'checking' | 'ready' | 'burning' | 'blocked';
/** what stops the panel from burning at all: a problem of the video or the browser, or no video in the page, or no text */
type Blocked = BurnProblem | 'gone' | 'no_cues';

/** The preview picture is at most this wide: the layout is relative to the picture, so a small one looks the same. */
const PREVIEW_WIDTH = 640;

function baseName(fileName: string): string {
  const base = fileName.replace(/\.[A-Za-z0-9]{1,5}$/, '').trim();
  return base || 'video';
}

/**
 * "Burn into video": a copy of the visitor's video with the subtitles drawn on it. Everything happens in this browser
 * (engine/burn): a worker decodes the video, draws the cue of each frame with the browser's own text engine and encodes it
 * again; the sound is copied untouched. The panel shows a real frame with the real text, the limits before anything starts,
 * a progress bar with the time left, and a Cancel that ends the worker.
 */
@Component({
  selector: 'app-burn-panel',
  imports: [FormsModule, TPipe],
  templateUrl: './burn-panel.html',
  styleUrl: './burn-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:beforeunload)': 'onBeforeUnload($event)' },
})
export class BurnPanel {
  /** the original file's name: the new one is "<name>-subtitled.mp4" */
  fileName = input.required<string>();
  /** gives the video file the transcript was made from (null when the page no longer has it); called once, when the panel opens */
  loadFile = input.required<() => Promise<Blob | null>>();
  segments = input.required<Segment[]>();
  /** the transcript's language code, for finding where Thai or Chinese text may break */
  language = input<string | null>(null);
  /** the playhead (seconds): the preview starts at the line being played */
  time = input(0);
  /** the subtitle line length, shared with the export menu */
  chars = model(42);
  closed = output<void>();

  size = signal<BurnSize>('medium');
  position = signal<BurnPosition>('bottom');
  box = signal(true);

  phase = signal<Phase>('checking');
  facts = signal<BurnFacts | null>(null);
  /** why the panel cannot burn (shown instead of the controls) */
  blocked = signal<Blocked | null>(null);
  /** why the last try failed (the controls stay: the visitor can try again) */
  failed = signal<BurnProblem | null>(null);
  progress = signal<BurnProgress | null>(null);
  result = signal<BurnResult | null>(null);
  previewIndex = signal(0);
  private bitmap = signal<ImageBitmap | null>(null);

  readonly maxMinutes = MAX_DURATION_SECONDS / 60;
  readonly maxSize = fmtBytesShort(MAX_FILE_BYTES);

  private i18n = inject(I18nService);
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  private client = inject(BURN_CLIENT)();
  private canvas = viewChild<ElementRef<HTMLCanvasElement>>('preview');
  private file: Blob | null = null;
  private run: BurnRun | null = null;
  private frameSeq = 0;
  private destroyed = false;

  style = computed<BurnStyle>(() => ({ size: this.size(), position: this.position(), box: this.box() }));

  /** The same cues the SRT export makes (same line length), so the burned text is what the visitor would download. */
  cues = computed<BurnCue[]>(() => buildCues(this.segments(), { maxChars: this.chars() }).map((c) => ({ start: c.start, end: c.end, text: c.text })));

  previewCue = computed<BurnCue | null>(() => {
    const cues = this.cues();
    return cues.length ? cues[Math.min(this.previewIndex(), cues.length - 1)] : null;
  });

  busy = computed(() => this.phase() === 'burning');

  /** the problem as a plain sentence in the visitor's language */
  problemText = computed(() => this.say(this.blocked() ?? this.failed()));

  factsText = computed(() => {
    const f = this.facts();
    if (!f) return '';
    const parts = [`${f.width}×${f.height}`, this.i18n.t('Length {time}', { time: fmtTime(f.duration) })];
    if (f.output) parts.push(f.output.ext.toUpperCase());
    return parts.join(' · ');
  });

  scaledNote = computed(() => {
    const f = this.facts();
    return f && (f.outWidth !== f.width || f.outHeight !== f.height) && f.output
      ? this.i18n.t('Larger than full HD, so it is scaled down to {width}×{height}.', { width: f.outWidth, height: f.outHeight })
      : '';
  });

  progressText = computed(() => {
    const p = this.progress();
    if (!p) return '';
    const parts = [this.i18n.t('{n}% done', { n: Math.floor(p.fraction * 100) })];
    if (p.etaSeconds !== null) parts.push(fmtEta(p.etaSeconds, (k, v) => this.i18n.t(k, v)));
    return parts.join(' · ');
  });

  constructor() {
    // the video the page holds: read its facts (and find out whether it can be burned here)
    afterNextRender(() => void this.load());
    // the picture behind the preview: one frame of the video where the shown line is spoken
    effect(() => {
      const cue = this.previewCue();
      const ready = this.phase() !== 'checking' && this.phase() !== 'blocked';
      untracked(() => {
        if (ready) void this.loadFrame(cue);
      });
    });
    // the preview: that frame with the line drawn by the very code that draws every frame of the burned video
    afterRenderEffect(() => {
      const canvas = this.canvas()?.nativeElement;
      const bitmap = this.bitmap();
      const cue = this.previewCue();
      const style = this.style();
      if (!canvas || !bitmap) return;
      if (canvas.width !== bitmap.width) canvas.width = bitmap.width;
      if (canvas.height !== bitmap.height) canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(bitmap, 0, 0);
      if (cue) drawCaption(ctx, canvas.width, canvas.height, cue.text, style, this.locale());
    });
    // start at the line being played
    effect(() => {
      const t = this.time();
      untracked(() => {
        if (this.phase() === 'checking') this.previewIndex.set(this.indexAt(t));
      });
    });
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.client.dispose();
      this.bitmap()?.close();
    });
  }

  private locale(): string {
    return this.language() ?? this.i18n.locale();
  }

  private indexAt(t: number): number {
    const cues = this.cues();
    const showing = cueAt(cues, t);
    if (showing) return cues.indexOf(showing);
    const next = cues.findIndex((c) => c.start >= t);
    return next >= 0 ? next : 0;
  }

  private async load(): Promise<void> {
    try {
      this.file = await this.loadFile()();
    } catch {
      this.file = null;
    }
    if (this.destroyed) return;
    if (!this.file) return this.block('gone');
    try {
      const facts = await this.client.probe(this.file);
      if (this.destroyed) return;
      this.facts.set(facts);
      if (facts.problem) return this.block(facts.problem);
      if (!this.cues().length) return this.block('no_cues');
      this.blocked.set(null);
      this.previewIndex.set(this.indexAt(this.time()));
      this.phase.set('ready');
    } catch (e) {
      if (!this.destroyed) this.block(e instanceof BurnError ? e.code : 'failed');
    }
  }

  private block(why: Blocked): void {
    this.blocked.set(why);
    this.phase.set('blocked');
  }

  private async loadFrame(cue: BurnCue | null): Promise<void> {
    const file = this.file;
    const facts = this.facts();
    if (!file || !facts) return;
    const seq = ++this.frameSeq;
    const at = cue ? (cue.start + Math.min(cue.end, cue.start + 4)) / 2 : 0;
    try {
      const bitmap = await this.client.frame(file, Math.min(at, Math.max(0, facts.duration - 0.2)), PREVIEW_WIDTH);
      if (seq !== this.frameSeq || this.destroyed) {
        bitmap.close();
        return;
      }
      this.bitmap.update((old) => {
        old?.close();
        return bitmap;
      });
    } catch {
      // no preview picture: the controls and the burn itself still work
    }
  }

  step(by: 1 | -1): void {
    const n = this.cues().length;
    if (n) this.previewIndex.update((i) => (i + by + n) % n);
  }

  async start(): Promise<void> {
    const file = this.file;
    const facts = this.facts();
    if (!file || !facts || this.busy() || !this.cues().length) return;
    this.failed.set(null);
    this.result.set(null);
    this.progress.set(null);
    this.phase.set('burning');
    const run = this.client.burn(
      { file, baseName: baseName(this.fileName()), cues: this.cues(), style: this.style(), locale: this.locale() },
      (p) => this.progress.set(p),
    );
    this.run = run;
    try {
      const result = await run.promise;
      if (this.destroyed) return;
      this.result.set(result);
      saveFile(result.file, result.name);
      this.toast.success(this.i18n.t('Your video is ready. Look for {name} in your downloads.', { name: result.name }), this.i18n.t('Download started'));
    } catch (e) {
      if (!this.destroyed) this.failed.set(e instanceof BurnError ? e.code : 'failed');
    } finally {
      this.run = null;
      if (!this.destroyed) this.phase.set('ready');
    }
  }

  cancel(): void {
    this.run?.cancel();
  }

  downloadAgain(): void {
    const r = this.result();
    if (r) saveFile(r.file, r.name);
  }

  close(): void {
    if (this.busy()) return;
    this.closed.emit();
  }

  /** Leaving the page while it burns would lose the work: the browser asks first. */
  onBeforeUnload(event: Event): void {
    if (!this.busy()) return;
    event.preventDefault();
    (event as BeforeUnloadEvent).returnValue = '';
  }

  private say(code: Blocked | null): string {
    const f = this.facts();
    const t = (k: string, p?: Record<string, string | number>) => this.i18n.t(k, p);
    switch (code) {
      case null:
        return '';
      case 'gone':
        return t('The video is no longer in this page, so subtitles cannot be burned into it. Add the video again to transcribe it, then try again.');
      case 'no_cues':
        return t('There are no subtitles to burn.');
      case 'no_video':
        return t('This file has no picture, so there is nothing to put subtitles on.');
      case 'unreadable':
        return t('This browser cannot open this video file.');
      case 'too_long':
        return t('This video is {length} long. Burning works for videos up to {minutes} minutes. Cut it shorter, or download the subtitles (.srt) and add them in a video editor.', {
          length: fmtTime(f?.duration ?? 0),
          minutes: this.maxMinutes,
        });
      case 'too_big':
        return t('This file is too big. Burning works for files up to {limit}. Cut the video smaller, or download the subtitles (.srt) and add them in a video editor.', { limit: this.maxSize });
      case 'cannot_decode':
        return t('This browser cannot read the picture of this video. Try a recent Chrome or Edge on a computer.');
      case 'cannot_encode':
        return t('This browser cannot write a new video file. Try a recent Chrome or Edge on a computer.');
      case 'no_audio_copy':
        return t('The sound of this video is in a format this browser cannot keep, so the new video would have no sound. Nothing was made.');
      case 'out_of_memory':
        return t('There is not enough memory or space on this device to make the video. Try a shorter video or close other tabs.');
      case 'cancelled':
        return t('Stopped. Nothing was saved.');
      default:
        return t('Something went wrong while burning the subtitles. Please try again.');
    }
  }
}
