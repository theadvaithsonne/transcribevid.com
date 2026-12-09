import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, ElementRef, Injector, computed, effect, inject, input, signal, untracked, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription, firstValueFrom } from 'rxjs';
import { ApiService } from '../../core/api.service';
import { translateDownloadNote } from '../../core/download-note';
import { fmtEta, fmtTime } from '../../core/format';
import { errorDetail, isBusy, isTransient } from '../../core/http-error';
import { JobsStore } from '../../core/jobs.store';
import { LogService } from '../../core/log.service';
import { ExportFormat, Job, JobSummary, Segment, SegmentEdit } from '../../core/models';
import { SessionService } from '../../core/session.service';
import { SiteService } from '../../core/site.service';
import { TidyService } from '../../core/tidy.service';
import { TitleService } from '../../core/title.service';
import { ToastService } from '../../core/toast.service';
import { printTranscript } from '../../core/transport/print-view';
import { tidyFile, tidyText } from '../../core/transport/tidy-export';
import { canWriteJobPdf } from '../../engine/export/pdf';
import { tidyLanguage } from '../../engine/export/tidy';
import { TRANSPORT } from '../../core/transport/token';
import type { Transport } from '../../core/transport/transport';
import { I18nService } from '../../i18n/i18n.service';
import { _t } from '../../i18n/mark';
import { LocalePathPipe, TPipe } from '../../i18n/t.pipe';
import { BurnPanel } from './burn-panel';
import { TranscriptView, findActiveId } from './transcript';

/**
 * The download formats, most wanted first. The hint says in plain words what each one is for. `inBrowserOnly`: the
 * server has no such export (the Word file is written by engine/export/docx.ts in the visitor's browser).
 */
export const EXPORTS: { fmt: ExportFormat; label: string; hint: string; ext: string; inBrowserOnly?: boolean }[] = [
  { fmt: 'pdf', label: _t('PDF document (.pdf)'), hint: _t('Ready to print or share'), ext: 'pdf' },
  { fmt: 'docx', label: _t('Word document (.docx)'), hint: _t('Opens in Word and Google Docs'), ext: 'docx', inBrowserOnly: true },
  { fmt: 'plain', label: _t('Plain text (.txt)'), hint: _t('Just the words, in paragraphs'), ext: 'txt' },
  { fmt: 'txt', label: _t('Text with times (.txt)'), hint: _t('Each line with its time, like [00:12]'), ext: 'txt' },
  { fmt: 'srt', label: _t('Subtitles (.srt)'), hint: _t('For video players and editors'), ext: 'srt' },
  { fmt: 'vtt', label: _t('Web subtitles (.vtt)'), hint: _t('For YouTube and web video'), ext: 'vtt' },
  { fmt: 'md', label: _t('Markdown (.md)'), hint: _t('For notes apps'), ext: 'md' },
  { fmt: 'json', label: _t('JSON (.json)'), hint: _t('For developers: words, times, confidence'), ext: 'json' },
];

export const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

/** What the progress card says for each step, in plain words. */
const PHASE_TEXT: Record<string, string> = {
  extracting: _t('Preparing the audio…'),
  loading_model: _t('Getting the speech engine ready…'),
  transcribing: _t('Transcribing…'),
};

/** The file name from a Content-Disposition header (moved to core/transport, kept here for its callers and spec). */
export { fileNameFrom } from '../../core/transport/file-name';

/** Hands a file to the browser's downloads (the server's name is kept). */
function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000); // iOS reads the file a moment later
}

/** The text inside a Blob (Blob.text where it exists, a FileReader in older browsers). */
function readText(blob: Blob): Promise<string> {
  if (typeof blob.text === 'function') return blob.text();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result ?? ''));
    r.onerror = () => reject(r.error);
    r.readAsText(blob);
  });
}

/** The last way to copy when the Clipboard API is missing (http on a local network) or refuses. */
function copyWithSelection(text: string): boolean {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

@Component({
  selector: 'app-job',
  imports: [FormsModule, RouterLink, TranscriptView, BurnPanel, TPipe, LocalePathPipe],
  templateUrl: './job.html',
  styleUrl: './job.scss',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'closeMenu(true)',
    '(window:beforeunload)': 'onBeforeUnload($event)',
    '(window:pagehide)': 'onPageHide()',
  },
})
export class JobPage {
  id = input.required<string>();

  private api = inject(ApiService);
  private injector = inject(Injector);
  private router = inject(Router);
  private route = inject(ActivatedRoute, { optional: true });

  subtitleFormat(): 'srt' | 'vtt' | null {
    const format = this.route?.snapshot?.queryParamMap?.get('subtitle');
    return format === 'srt' || format === 'vtt' ? format : null;
  }
  private destroyRef = inject(DestroyRef);
  private log = inject(LogService);
  private titles = inject(TitleService);
  private session = inject(SessionService);
  private toast = inject(ToastService);
  private i18n = inject(I18nService);
  store = inject(JobsStore);
  site = inject(SiteService);
  /** the "tidy text" switches (the transcript list shows the tidy text, downloads and Copy text use it) */
  tidy = inject(TidyService);

  job = signal<Job | null>(null);
  notFound = signal(false);
  /** the transcript is gone because the visitor's session ended (its data is deleted), not because it was deleted by hand */
  sessionEnded = signal(false);
  time = signal(0);
  speed = signal(1);
  /** the open dropdown (a bottom sheet on a phone): the export formats, the "More" list, or the re-transcribe form */
  menu = signal<'export' | 'more' | 'rerun' | null>(null);
  /** the media is playing right now (only then is the "Follow playback" switch offered) */
  playing = signal(false);
  saving = signal(false);
  /** the server could not be reached while loading this job (shown instead of "not found") */
  unreachable = signal(false);
  /** the server's reason for turning the request away (429 busy / rate limited, 503 full); '' when it did not */
  busy = signal('');
  // one flag per request a button starts: the button is disabled while it runs, so it can never be sent twice
  copying = signal(false);
  exporting = signal<ExportFormat | null>(null);
  cancelling = signal(false);
  rerunning = signal(false);
  deleting = signal(false);
  subtitleChars = 42;
  renaming = signal(false);
  titleDraft = '';
  rerunModel = '';
  rerunLanguage: string | null = null;
  rerunOutputScript: 'hinglish' | 'original' = 'original';
  rerunEngine: 'whisper' | 'qwen' = 'whisper';
  rerunRomanizer: 'auto' | 'indicxlit' | 'basic' = 'auto';
  restyling = signal(false);
  /** the "Burn into video" panel is open */
  burnOpen = signal(false);

  /**
   * How many files the visitor just uploaded when this page was opened straight after an upload (0 otherwise). Read
   * once from the history entry and cleared there, so a reload (F5) does not say "Upload complete" again.
   */
  justUploaded = signal(this.takeJustUploaded());

  /** the formats this edition can make (no Word file from the server) */
  exports = computed(() => EXPORTS.filter((e) => !e.inBrowserOnly || this.site.inBrowser()));
  speeds = SPEEDS;
  fmtTime = fmtTime;

  private player = viewChild<ElementRef<HTMLMediaElement>>('player');
  private transcript = viewChild(TranscriptView);
  /** the transcript list last on screen (kept after it is destroyed, to save a line that was still being edited) */
  private list?: TranscriptView;
  private watchSub?: Subscription;
  private fetchSub?: Subscription;
  private retryTimer?: ReturnType<typeof setTimeout>;
  private destroyed = false;
  private pendingSaves = 0;
  /** the "server is busy" message was already shown for this spell (so the retries do not repeat it) */
  private busyShown = false;
  /** the job the upload toast is for */
  private uploadedId: string | null = null;
  /** the job on screen was queued or running: when it turns "done", "Transcript ready" is said once */
  private wasActive = false;
  private lastExport = { fmt: '', at: 0 };

  /** the models the server allows for a re-run */
  rerunModels() {
    return this.store.models().filter((m) => this.site.modelAllowed(m.id) && (m.engine ?? 'whisper') === this.rerunEngine);
  }
  qwenAvailable = computed(() => this.store.models().some((m) => m.engine === 'qwen' && this.site.modelAllowed(m.id)));
  /** Qwen3-ASR is listed but cannot run here (in-browser edition): the reason, '' when at least one Qwen model can. */
  qwenBlocked = computed(() => {
    const qwen = this.store.models().filter((m) => m.engine === 'qwen' && this.site.modelAllowed(m.id));
    return qwen.length && qwen.every((m) => m.reason) ? (qwen[0].reason as string) : '';
  });
  /** A language's name in the page's language (the browser knows them all); the English name from the list in English. */
  languageLabel(code: string, english: string): string {
    const locale = this.i18n.locale();
    if (locale === 'en') return english;
    try {
      return new Intl.DisplayNames([locale], { type: 'language' }).of(code) ?? english;
    } catch {
      return english;
    }
  }

  changeRerunEngine() {
    const list = this.rerunModels();
    this.rerunModel = (list.find((m) => !m.reason) ?? list[0])?.id ?? 'small';
  }
  conversionWarning = computed(() => this.job()?.segments.find((s) => s.conversion_warning)?.conversion_warning ?? '');

  /** The language the text is written in (English after a translation), which decides the filler sounds that are removed. */
  tidyLang = computed(() => {
    const j = this.job();
    return j ? tidyLanguage(j) : null;
  });

  /** The segment under the playhead. The clock ticks several times a second; this only changes when the line does. */
  activeSeg = computed(() => findActiveId(this.job()?.segments ?? [], this.time()));
  active = computed(() => ['queued', 'running'].includes(this.job()?.status ?? ''));
  /** ticks every second while the job runs, for the "time so far" clock */
  private readonly clock = signal(Date.now());
  private readonly running = computed(() => this.job()?.status === 'running');
  /** seconds since the job started (running), null otherwise */
  elapsed = computed<number | null>(() => {
    const j = this.job();
    if (!j || j.status !== 'running' || !j.started_at) return null;
    return Math.max(0, this.clock() / 1000 - j.started_at);
  });
  hasMedia = computed(() => !!this.job()?.media_url);
  /**
   * In-browser edition: the player plays a WAV made from the decoded audio, because the browser cannot play the file
   * itself (.mkv, .avi ...): an audio player, even for a video file (the server's preview.mp3 is audio too).
   */
  audioPreview = signal(false);
  private previewSub?: Subscription;
  hasVideo = computed(() => this.hasMedia() && this.job()?.media_kind === 'video' && !this.audioPreview());
  /** A finished transcript of a video can be burned into a copy of it (in-browser edition: the video never leaves the device). */
  showBurn = computed(() => {
    const j = this.job();
    return this.site.inBrowser() && j?.status === 'done' && j.media_kind === 'video' && j.segments.length > 0;
  });
  /** The video for the burner: the original as the browser stored it (also a file the player can only play as audio), else what the player holds. */
  burnFile = async (): Promise<Blob | null> => {
    const j = this.job();
    if (!j) return null;
    try {
      const t = this.injector.get(TRANSPORT);
      const stored = t.mediaFile ? await firstValueFrom(t.mediaFile(j.id)) : null;
      if (stored) return stored;
    } catch {
      // fall through to the player's source
    }
    return this.hasVideo() && j.media_url ? (await fetch(j.media_url)).blob() : null;
  };
  /** Completion means decoding finished; it does not establish transcript accuracy. */
  qualityConcern = computed(() => {
    const j = this.job();
    if (!j || j.status !== 'done') return '';
    if (!j.segments.length) return this.i18n.t('No speech was transcribed. Check the recording and the selected language.');
    if (j.segments.some((s) => !s.edited && s.review_reasons?.length)) {
      return this.i18n.t('Some passages need a listening check because of repeated text or an uncertain speech boundary.');
    }
    if (j.stats?.avg_confidence != null && j.stats.avg_confidence < 0.6) {
      return this.i18n.t('This transcript has low model confidence. Listen to the recording and check the spoken language before using the text.');
    }
    if (j.options.language == null && j.language_probability != null && j.language_probability < 0.8) {
      return this.i18n.t('The spoken language could not be identified confidently. Choose the language you hear and try again.');
    }
    return '';
  });
  /** "English", or the language code when the name is not known; "English → English" is never shown */
  languageName = computed(() => {
    const code = this.job()?.language;
    if (!code) return '';
    return this.languageLabel(code, this.store.languages().find((l) => l.code === code)?.name ?? code.toUpperCase());
  });
  /** The model's confidence is a review signal, not measured accuracy. */
  facts = computed(() => {
    const j = this.job();
    if (!j) return [] as string[];
    const out: string[] = [];
    const lang = this.languageName();
    if (lang) out.push(j.options.task === 'translate' && j.language !== 'en' ? this.i18n.t('{language} → English', { language: lang }) : lang);
    if (j.duration) out.push(this.i18n.t('Length {time}', { time: fmtTime(j.duration) }));
    if (j.status === 'done' && j.started_at && j.finished_at && j.finished_at >= j.started_at && j.finished_at - j.started_at < 86_400 * 7) {
      out.push(this.i18n.t('Transcribed in {time}', { time: fmtTime(j.finished_at - j.started_at) }));
    }
    const st = j.stats;
    if (st?.word_count) {
      const locale = this.i18n.locale();
      out.push(
        st.word_count === 1
          ? this.i18n.t('1 word')
          : this.i18n.t('{n} words', { n: st.word_count.toLocaleString(locale === 'en' ? 'en-US' : locale) }),
      );
      if (st.avg_confidence != null) out.push(this.i18n.t('{n}% model confidence', { n: Math.round(st.avg_confidence * 100) }));
    }
    return out;
  });
  /** How full the bar is: the transcript so far, or the model download; null = an animated bar (no figure yet). */
  barValue = computed<number | null>(() => {
    const j = this.job();
    if (!j || j.status !== 'running') return null;
    if (j.phase === 'transcribing') return j.progress;
    if (j.phase === 'loading_model' && j.download?.total) return Math.min(1, j.download.loaded / j.download.total);
    return null;
  });
  /** The progress card: what is happening now, and how far it is. */
  statusText = computed(() => {
    const j = this.job();
    if (!j) return '';
    return j.status === 'queued' ? this.i18n.t('Waiting in line…') : this.i18n.t(PHASE_TEXT[j.phase ?? 'extracting'] ?? _t('Working…'));
  });
  statusDetail = computed(() => {
    const j = this.job();
    if (!j) return '';
    const parts: string[] = [];
    // floor, so 99.6% never reads "100%" before it is done (the tiny nudge keeps 0.29 from reading 28%)
    if (j.status === 'running' && j.phase === 'transcribing') parts.push(this.i18n.t('{n}% done', { n: Math.floor(j.progress * 100 + 1e-6) }));
    // in-browser edition: the first use of a model downloads it into this browser
    if (j.status === 'running' && j.phase === 'loading_model' && j.download?.total) {
      const mb = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(2)} GB` : `${Math.round(n / 1e6)} MB`);
      parts.push(this.i18n.t('Downloading the speech model (first time only): {loaded} of {total}', { loaded: mb(j.download.loaded), total: mb(j.download.total) }));
      // waiting for the connection, retrying, continuing a download saved before a reload
      if (j.download.note) parts.push(translateDownloadNote(j.download.note, (k, p) => this.i18n.t(k, p)));
    }
    if (j.eta_seconds) parts.push(fmtEta(j.eta_seconds));
    const spent = this.elapsed();
    // a clock from another device (or a start time that makes no sense) is better left out than shown wrong
    if (spent !== null && spent < 86_400) parts.push(this.i18n.t('Time so far {time}', { time: fmtTime(spent) }));
    return parts.join(' · ');
  });

  constructor() {
    // the clock only ticks while something is running
    effect((onCleanup) => {
      if (!this.running()) return;
      untracked(() => this.clock.set(Date.now()));
      const t = setInterval(() => this.clock.set(Date.now()), 1000);
      onCleanup(() => clearInterval(t));
    });
    effect(() => {
      const id = this.id();
      untracked(() => {
        const shown = this.job();
        if (shown && shown.id !== id) this.flushEdit(shown.id); // a line still being edited in the job we leave is saved
        if (this.uploadedId === null) this.uploadedId = id;
        else if (id !== this.uploadedId) this.justUploaded.set(0); // the upload message is only for the job we just uploaded
        this.wasActive = false;
        this.load(id);
      });
    });
    effect(() => {
      const list = this.transcript();
      if (list) this.list = list;
    });
    // the session ended while a transcript is open (found out by the periodic session check): it is gone for good
    effect(() => {
      if (this.session.ended()) untracked(() => this.onSessionEnded());
    });
    this.destroyRef.onDestroy(() => {
      const shown = this.job();
      if (shown) this.flushEdit(shown.id); // Back button or a link while a line is open: the change is not lost
      this.destroyed = true;
      this.cancelPending();
    });
  }

  private onSessionEnded() {
    if (!this.job()) return;
    this.cancelPending();
    this.job.set(null);
    this.sessionEnded.set(true);
  }

  /** True while this page still shows job `id` (not destroyed, not switched to another job). */
  private current(id: string) {
    return !this.destroyed && this.id() === id;
  }

  /** Stops everything in flight for the previous job: the request, the live stream and the retry timer. */
  private cancelPending() {
    this.fetchSub?.unsubscribe();
    this.watchSub?.unsubscribe();
    this.previewSub?.unsubscribe();
    this.fetchSub = this.watchSub = this.previewSub = undefined;
    clearTimeout(this.retryTimer);
  }

  /**
   * In-browser edition: a finished transcript of a file the browser cannot play gets a player made from the decoded
   * audio (built in the background; the transcript is usable meanwhile), shown as an audio player. The server
   * edition never needs this (its media_url is the original or its preview.mp3).
   */
  private requestPreview(j: Job) {
    if (j.status !== 'done' || !this.site.inBrowser()) return;
    let preview: Transport['mediaPreview'];
    try {
      const t = this.injector.get(TRANSPORT);
      preview = t.mediaPreview?.bind(t);
    } catch {
      return;
    }
    if (!preview) return;
    const id = j.id;
    this.previewSub = preview(id).subscribe({
      next: (r) => {
        const now = this.job();
        if (!r || !this.current(id) || now?.id !== id) return;
        this.audioPreview.set(r.audioOnly);
        if (now.media_url !== r.url) this.job.set({ ...now, media_url: r.url });
      },
      error: () => undefined, // no player, the transcript is unaffected
    });
  }

  // ------------------------------------------------------------------ loading + live updates
  /**
   * Fetches the job and, if it is still running, follows it live. `soft` keeps what is on screen (used for
   * refreshes and retries) instead of going back to the "Loading…" state.
   */
  private load(id: string, soft = false) {
    this.cancelPending();
    if (!soft) {
      this.job.set(null);
      this.notFound.set(false);
      this.sessionEnded.set(false);
      this.unreachable.set(false);
      this.busy.set('');
      this.time.set(0);
      this.playing.set(false);
      this.menu.set(null);
      this.burnOpen.set(false);
      this.renaming.set(false);
      this.cancelling.set(false);
      this.restyling.set(false);
      this.audioPreview.set(false);
    }
    this.fetchSub = this.api.getJob(id).subscribe({
      next: (j) => {
        if (!this.current(id)) return;
        this.job.set(this.withKnownSegments(j));
        this.notFound.set(false);
        this.unreachable.set(false);
        this.busy.set('');
        this.busyShown = false;
        this.titles.set({ title: j.title, noindex: true });
        if (!soft) this.log.info(`Job opened: ${j.title} (${j.status})`, { id: j.id });
        if (!soft || !this.rerunModel) {
          this.rerunModel = j.options.model;
          // Preserve Auto: a detected language must not become a forced choice on the next run.
          this.rerunLanguage = j.options.language ?? null;
          this.rerunOutputScript = j.options.output_script ?? 'original';
          this.rerunEngine = j.options.engine ?? 'whisper';
          this.rerunRomanizer = j.options.romanizer ?? 'auto';
        }
        this.afterStatus(j);
        if (j.status === 'queued' || j.status === 'running') this.watch(id, j.segments.length);
        else this.requestPreview(this.job() ?? j);
      },
      error: (e) => {
        if (!this.current(id)) return;
        if (isBusy(e)) {
          // rate limited or full: the transcript is not gone, say why and try again in a moment
          const why = errorDetail(e, this.i18n.t('The server is busy right now.'));
          if (!this.job()) this.busy.set(why);
          else if (!this.busyShown) {
            this.busyShown = true;
            this.toast.warning(why, this.i18n.t('Server busy'));
          }
          this.scheduleRetry(id, 5000);
        } else if (isTransient(e)) {
          // server down or erroring: this is not "deleted", keep trying while the page is open
          this.busy.set('');
          if (!this.job()) this.unreachable.set(true);
          this.scheduleRetry(id, 3000);
        } else {
          this.gone(id);
        }
      },
    });
  }

  /**
   * What a new status means to the visitor, said once: "Upload complete" when we come straight from the upload, and
   * "Transcript ready" when a transcription that was running on this page has finished.
   */
  private afterStatus(j: JobSummary) {
    const running = j.status === 'queued' || j.status === 'running';
    if (running && j.cancel_requested) this.cancelling.set(true);
    if (!running && this.cancelling()) {
      this.cancelling.set(false);
      if (j.status === 'cancelled') this.toast.info(this.i18n.t('The text found so far is kept.'), this.i18n.t('Cancelled'));
    }
    const files = this.justUploaded();
    if (files && j.id === this.uploadedId) {
      this.justUploaded.set(0);
      if (j.status === 'done') this.toast.success(this.i18n.t('Your transcript is ready below.'), this.i18n.t('Upload complete'));
      else if (running)
        this.toast.success(
          files > 1
            ? this.i18n.t('Transcription has started. Your other files are under Transcripts at the top of the page.')
            : this.i18n.t('Transcription has started. The text appears below as it is recognised.'),
          this.i18n.t('Upload complete'),
        );
    } else if (this.wasActive && j.status === 'done') {
      this.toast.success(this.i18n.t('You can now read, fix and download it.'), this.i18n.t('Transcript ready'));
    }
    this.wasActive = running;
  }

  /** The server does not have this transcript (any more). */
  private gone(id: string) {
    this.log.warn(`Job not found or failed to load: ${id}`);
    this.job.set(null);
    if (!this.site.isPublic() && !this.site.inBrowser()) {
      this.notFound.set(true);
      return;
    }
    // On the public site transcripts vanish when their session ends: ask the server whether that is what happened.
    this.session.check().subscribe({
      next: (ended) => {
        if (!this.current(id)) return;
        if (ended) this.sessionEnded.set(true);
        else this.notFound.set(true);
      },
      error: () => {
        if (this.current(id)) this.notFound.set(true);
      },
    });
  }

  private scheduleRetry(id: string, ms: number) {
    clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(() => {
      if (this.current(id)) this.load(id, true);
    }, ms);
  }

  private watch(id: string, since: number) {
    this.watchSub?.unsubscribe();
    this.watchSub = this.api.watch(id, since).subscribe({
      next: (e) => {
        if (!this.current(id)) return;
        if (e.type === 'segments') {
          this.job.update((j) => (j ? { ...j, segments: this.mergeSegments(j.segments, e.data as Segment[]) } : j));
        } else {
          const upd = e.data as JobSummary;
          this.job.update((j) => (j ? { ...j, ...upd, segments: j.segments } : j));
          this.store.upsert(upd);
        }
      },
      complete: () => {
        if (!this.current(id)) return;
        this.load(id, true); // final state (and the finished transcript) from the server
        this.store.refresh();
        this.store.refreshModels();
      },
      error: () => this.scheduleRetry(id, 2000),
    });
  }

  /** Reads the "just uploaded" flag from the history entry and clears it so a reload (F5) does not repeat it. */
  private takeJustUploaded(): number {
    try {
      const state = history.state as { justUploaded?: number } | null;
      const n = Number(state?.justUploaded) || 0;
      if (n) history.replaceState({ ...state, justUploaded: undefined }, '');
      return Math.max(0, n);
    } catch {
      return 0;
    }
  }

  /** Append new segments, ignoring any the browser re-sent after an SSE reconnect. */
  private mergeSegments(have: Segment[], incoming: Segment[]) {
    const seen = new Set(have.map((s) => s.id));
    return [...have, ...incoming.filter((s) => !seen.has(s.id))];
  }

  /**
   * The job from the server, with the segment objects already on screen kept where nothing changed: the list keeps
   * those rows as they are (no rebuild of thousands of rows after one edit).
   */
  private withKnownSegments(j: Job): Job {
    const cur = this.job();
    if (!cur || cur.id !== j.id || !cur.segments.length) return j;
    const known = new Map(cur.segments.map((s) => [s.id, s]));
    let reused = 0;
    const segments = j.segments.map((s) => {
      const k = known.get(s.id);
      if (k && k.text === s.text && k.start === s.start && k.end === s.end && !!k.edited === !!s.edited && k.confidence === s.confidence && !!k.words === !!s.words) {
        reused++;
        return k;
      }
      return s;
    });
    return reused ? { ...j, segments } : j;
  }

  /** Opens a transcript page in the page's language (English keeps the router's array form). */
  private goToJob(id: string) {
    const url = this.i18n.path(`/jobs/${id}`);
    if (url === `/jobs/${id}`) this.router.navigate(['/jobs', id]);
    else this.router.navigateByUrl(url);
  }

  // ------------------------------------------------------------------ menus
  reviewQuality(ev: Event) {
    ev.stopPropagation(); // the document's outside-click handler must not close the form immediately
    this.menu.set('rerun');
    setTimeout(() => {
      if (!this.destroyed && this.menu() === 'rerun') document.getElementById('rl')?.focus();
    });
  }

  toggleMenu(which: 'export' | 'more', ev?: Event) {
    const open = this.menu();
    const isOpen = which === 'more' ? open === 'more' || open === 'rerun' : open === which;
    this.menu.set(isOpen ? null : which);
    if (!isOpen) this.fitMenu(ev);
  }

  /**
   * A dropdown is never taller than the room left below its button (a 768px window would otherwise cut the
   * last formats off); it scrolls inside instead. Phones use bottom sheets and ignore this.
   */
  private fitMenu(ev?: Event) {
    const btn = ev?.currentTarget as HTMLElement | null;
    if (!btn?.getBoundingClientRect) return;
    const main = btn.closest('main') ?? document.documentElement;
    const bottom = Math.min(innerHeight, main.getBoundingClientRect().bottom || innerHeight);
    const room = Math.floor(bottom - btn.getBoundingClientRect().bottom - 20);
    btn.closest('.menu-wrap')?.parentElement?.style.setProperty('--menu-room', `${Math.max(240, room)}px`);
  }

  /** Escape (or a tap on the scrim) closes the open dropdown; with Escape the focus goes back to its button. */
  closeMenu(refocus = false) {
    const open = this.menu();
    if (!open) return;
    this.menu.set(null);
    if (refocus) setTimeout(() => document.querySelector<HTMLElement>(`[data-menu="${open === 'rerun' ? 'more' : open}"]`)?.focus());
  }

  /**
   * A click anywhere outside an open dropdown closes it. The event path is used instead of the target because
   * the clicked item may already have left the page (the "Re-transcribe" entry is replaced by its own form).
   */
  onDocumentClick(ev: Event) {
    if (!this.menu()) return;
    const inside = ev.composedPath().some((n) => n instanceof Element && n.classList.contains('menu-wrap'));
    if (!inside) this.menu.set(null);
  }

  /** Leaving or reloading the tab while a change is not saved yet: the browser asks first. */
  onBeforeUnload(ev: BeforeUnloadEvent) {
    if (this.saving() || this.list?.pendingEdit()) {
      ev.preventDefault();
      ev.returnValue = '';
    }
  }

  /**
   * The tab is really going away (closed, reloaded, or Back to another site) with a line still open in its editor: the
   * change is sent with a keepalive request, which the browser delivers even after the page is gone.
   */
  onPageHide() {
    const j = this.job();
    const edit = this.list?.pendingEdit();
    if (!j || !edit) return;
    // in-browser edition: there is no server to send it to (the request went to the static host and the edit was
    // lost); it is written to this browser's storage instead, which a page that is going away still completes
    if (this.site.inBrowser()) {
      this.flushEdit(j.id);
      return;
    }
    if (typeof fetch !== 'function') return;
    this.list?.editingId.set(null);
    try {
      void fetch(`/api/jobs/${encodeURIComponent(j.id)}`, {
        method: 'PATCH',
        keepalive: true,
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ segments: [edit] }),
      }).catch(() => {});
    } catch {
      /* nothing more can be done while the page unloads */
    }
  }

  // ------------------------------------------------------------------ playback
  seek(t: number) {
    const el = this.player()?.nativeElement;
    if (!el) return;
    el.currentTime = Math.max(0, t);
    el.play().catch(() => {});
  }

  setSpeed(v: number) {
    if (!SPEEDS.includes(v)) return;
    this.speed.set(v);
    const el = this.player()?.nativeElement;
    if (el) el.playbackRate = v;
  }

  // ------------------------------------------------------------------ editing
  /** Saves line edits (one line, a deleted line, or a "replace all"). The line shows the new text at once. */
  save(edits: SegmentEdit[], jobId?: string) {
    const id = jobId ?? this.job()?.id ?? this.id();
    if (!edits.length) return;
    this.pendingSaves++;
    this.saving.set(true);
    const settle = () => {
      this.pendingSaves = Math.max(0, this.pendingSaves - 1);
      this.saving.set(this.pendingSaves > 0);
    };
    const before = this.job();
    if (before?.id === id) this.job.set(this.applyLocally(before, edits));
    const single = edits.length === 1 ? edits[0] : null;
    // not cancelled when leaving the page: an edit the user made should still reach the server
    this.api.patchJob(id, { segments: edits }).subscribe({
      next: (j) => {
        settle();
        if (this.current(id)) this.job.set(this.withKnownSegments(j));
        if (single?.deleted) this.toast.success(this.i18n.t('The line was removed.'), this.i18n.t('Line deleted'));
        else if (single) this.toast.success(this.i18n.t('Your change is saved.'), this.i18n.t('Saved'));
        else this.toast.success(this.i18n.t('Changed in {n} lines.', { n: edits.length }), this.i18n.t('Replaced'));
      },
      error: (e) => {
        settle();
        this.log.error('Could not save transcript edits', { id });
        if (this.current(id) && before?.id === id) {
          this.job.set(before); // what the server still has
          // a one-line change comes back in its editor, so nothing that was typed is lost
          if (single && !single.deleted) setTimeout(() => this.transcript()?.reopen(single.id, single.text));
        }
        const reopened = single && !single.deleted && this.current(id);
        this.toast.error(
          errorDetail(e, reopened ? this.i18n.t('Your change is still in its box: press Save to try again.') : this.i18n.t('Could not save the change.')),
          this.i18n.t('Not saved'),
        );
      },
    });
  }

  private applyLocally(j: Job, edits: SegmentEdit[]): Job {
    const byId = new Map(edits.map((e) => [e.id, e]));
    const segments: Segment[] = [];
    for (const s of j.segments) {
      const e = byId.get(s.id);
      if (!e) segments.push(s);
      else if (!e.deleted) segments.push({ ...s, text: e.text, words: null, edited: true });
    }
    return { ...j, segments };
  }

  /** A line that is still open in its editor (with a change) is saved now: the job is being left. */
  private flushEdit(jobId: string) {
    const edit = this.list?.pendingEdit();
    if (!edit) return;
    this.list?.editingId.set(null);
    this.save([edit], jobId);
  }

  startRename() {
    const j = this.job();
    if (!j) return;
    this.titleDraft = j.title;
    this.renaming.set(true);
    // focused, so a click elsewhere (its blur) saves it, and selected, so typing replaces the old name
    setTimeout(() => {
      const box = document.querySelector<HTMLInputElement>('.title-edit');
      box?.focus();
      box?.select();
    });
  }

  finishRename(commit: boolean) {
    if (!this.renaming()) return;
    this.renaming.set(false);
    const j = this.job();
    if (!j || !commit) return;
    const title = this.titleDraft.trim();
    if (title === j.title) return;
    if (!title) {
      this.toast.warning(this.i18n.t('A name cannot be empty, so the old name was kept.'), this.i18n.t('Name not changed'));
      return;
    }
    const id = j.id;
    const old = j.title;
    // the new name shows at once; it goes back if the server says no
    this.job.update((cur) => (cur?.id === id ? { ...cur, title } : cur));
    this.titles.set({ title, noindex: true });
    this.api.patchJob(id, { title }).subscribe({
      next: (res) => {
        if (this.current(id)) {
          this.job.update((cur) => (cur?.id === id ? { ...cur, title: res.title } : cur));
          this.titles.set({ title: res.title, noindex: true });
        }
        this.store.refresh();
        this.toast.success(this.i18n.t('It is now called “{title}”.', { title: res.title }), this.i18n.t('Renamed'));
      },
      error: (e) => {
        if (this.current(id) && this.job()?.title === title) {
          this.job.update((cur) => (cur?.id === id ? { ...cur, title: old } : cur));
          this.titles.set({ title: old, noindex: true });
        }
        this.toast.error(errorDetail(e, this.i18n.t('Could not rename the transcript.')), this.i18n.t('Not renamed'));
      },
    });
  }

  // ------------------------------------------------------------------ export, copy
  /**
   * Downloads one format. The file is fetched first, so a failure is said in a toast instead of a broken download,
   * and the button cannot start a second one while the first is on its way.
   */
  download(fmt: ExportFormat) {
    const j = this.job();
    const e = this.exports().find((x) => x.fmt === fmt);
    this.menu.set(null);
    if (!j || !e || this.exporting()) return;
    // a double click on the same format downloads it once
    if (this.lastExport.fmt === fmt && Date.now() - this.lastExport.at < 1500) return;
    this.lastExport = { fmt, at: Date.now() };
    if (this.tidy.active()) {
      this.downloadTidy(j, e, fmt);
      return;
    }
    const extra: Record<string, number> = fmt === 'srt' || fmt === 'vtt' ? { max_chars: this.subtitleChars } : {};
    if (fmt === 'pdf' && this.api.kind === 'browser' && !canWriteJobPdf(j)) {
      // letters the standard PDF fonts cannot draw (Hindi, Chinese, Arabic, ...): the print dialog makes it ("Save as PDF")
      printTranscript(j);
      this.log.info('Export printed: pdf', { id: j.id });
      this.toast.info(this.i18n.t('Choose "Save as PDF" in the print dialog.'), this.i18n.t('Print to PDF'));
      return;
    }
    this.exporting.set(fmt);
    this.api.exportBlob(j.id, fmt, extra).subscribe({
      next: (file) => {
        this.exporting.set(null);
        const name = file.filename ?? `${j.title}.${e.ext}`;
        saveFile(file.blob, name);
        this.log.info(`Export downloaded: ${fmt}`, { id: j.id });
        this.toast.success(this.i18n.t('{label}. Look for it in your downloads.', { label: this.i18n.t(e.label) }), this.i18n.t('Download started'));
      },
      error: async (err: HttpErrorResponse) => {
        this.exporting.set(null);
        this.toast.error(await this.blobErrorDetail(err, this.i18n.t('Could not prepare the file. Please try again.')), this.i18n.t('Download failed'));
      },
    });
  }

  /**
   * A download with the tidy text (core/transport/tidy-export.ts). It is made here from the transcript on screen, in both
   * editions, so the file matches what the visitor sees; the stored transcript is not changed.
   */
  private downloadTidy(j: Job, e: { label: string; ext: string }, fmt: ExportFormat) {
    this.exporting.set(fmt);
    try {
      const file = tidyFile(j, fmt, { fillers: this.tidy.fillers(), paragraphs: this.tidy.paragraphs() }, this.subtitleChars);
      if ('print' in file) {
        printTranscript(file.print);
        this.log.info('Export printed: pdf (tidy text)', { id: j.id });
        this.toast.info(this.i18n.t('Choose "Save as PDF" in the print dialog.'), this.i18n.t('Print to PDF'));
      } else {
        saveFile(file.blob, file.filename ?? `${j.title}.${e.ext}`);
        this.log.info(`Export downloaded: ${fmt} (tidy text)`, { id: j.id });
        this.toast.success(this.i18n.t('{label}. Look for it in your downloads.', { label: this.i18n.t(e.label) }), this.i18n.t('Download started'));
      }
    } catch {
      this.toast.error(this.i18n.t('Could not prepare the file. Please try again.'), this.i18n.t('Download failed'));
    } finally {
      this.exporting.set(null);
    }
  }

  /** The server's reason from an error whose body came back as a Blob (a file request). */
  private async blobErrorDetail(err: HttpErrorResponse, fallback: string): Promise<string> {
    let body: unknown = err?.error;
    if (body instanceof Blob) {
      try {
        body = JSON.parse(await readText(body));
      } catch {
        body = null;
      }
    }
    return errorDetail({ status: err?.status, error: body as { detail?: unknown } | null }, fallback);
  }

  /** Copies the transcript (with its times) to the clipboard. */
  async copy() {
    const j = this.job();
    if (!j || this.copying()) return;
    this.copying.set(true);
    const text = this.tidy.active()
      ? Promise.resolve().then(() => tidyText(j, { fillers: this.tidy.fillers(), paragraphs: this.tidy.paragraphs() }))
      : firstValueFrom(this.api.exportText(j.id, 'txt'));
    text.catch(() => {}); // handled below; never an "unhandled rejection"
    try {
      const done = await this.writeClipboard(text);
      if (done) this.toast.success(this.i18n.t('The text is ready to paste.'), this.i18n.t('Copied'));
      else this.toast.error(this.i18n.t('Your browser blocked copying here. Use Export to save the text instead.'), this.i18n.t('Could not copy'));
    } catch (e) {
      this.toast.error(errorDetail(e, this.i18n.t('Could not load the text to copy.')), this.i18n.t('Could not copy'));
    } finally {
      this.copying.set(false);
    }
  }

  /**
   * Writes the text to the clipboard. The ClipboardItem route is started inside the click (Safari only allows that)
   * and is given the text when it arrives; writeText and a plain selection copy are the fallbacks.
   * Throws when the text itself could not be loaded; false when every way to copy was refused.
   */
  private async writeClipboard(text: Promise<string>): Promise<boolean> {
    const cb = typeof navigator !== 'undefined' ? navigator.clipboard : undefined;
    const Item = (globalThis as { ClipboardItem?: typeof ClipboardItem }).ClipboardItem;
    if (cb?.write && Item) {
      try {
        await cb.write([new Item({ 'text/plain': text.then((t) => new Blob([t], { type: 'text/plain' })) })]);
        return true;
      } catch {
        /* refused, or the text failed: the checks below tell which */
      }
    }
    const t = await text; // throws when the text could not be loaded
    if (cb?.writeText) {
      try {
        await cb.writeText(t);
        return true;
      } catch {
        /* blocked: try the old way */
      }
    }
    return copyWithSelection(t);
  }

  // ------------------------------------------------------------------ cancel, re-run, delete
  cancel() {
    const j = this.job();
    if (!j || this.cancelling()) return;
    if (!confirm(this.i18n.t('Stop this transcription? The text found so far is kept.'))) return;
    this.cancelling.set(true);
    this.api.cancel(j.id).subscribe({
      next: (upd) => {
        if (!this.current(j.id)) return;
        const pending = upd.status === 'running' || upd.status === 'queued';
        this.cancelling.set(pending);
        if (this.current(j.id)) this.job.update((cur) => (cur?.id === j.id ? { ...cur, ...upd, segments: cur.segments } : cur));
        this.wasActive = pending;
        this.store.refresh();
        if (pending) this.toast.info(this.i18n.t('Stopping the transcription worker. The text found so far is kept.'), this.i18n.t('Cancellation requested'));
        else if (upd.status === 'cancelled') this.toast.info(this.i18n.t('The text found so far is kept.'), this.i18n.t('Cancelled'));
        else this.toast.info(this.i18n.t('The transcript finished before it could be cancelled.'), this.i18n.t('Already finished'));
      },
      error: (e) => {
        this.cancelling.set(false);
        this.toast.error(errorDetail(e, this.i18n.t('Could not cancel the transcript.')), this.i18n.t('Not cancelled'));
        this.store.refresh();
      },
    });
  }

  rerun() {
    const id = this.job()?.id ?? this.id();
    if (this.rerunning()) return;
    this.rerunning.set(true);
    this.api.rerun(id, { engine: this.rerunEngine, model: this.rerunModel, language: this.rerunLanguage,
      output_script: this.rerunOutputScript, romanizer: this.rerunRomanizer }).subscribe({
      next: (j) => {
        this.rerunning.set(false);
        this.store.upsert(j);
        this.toast.success(this.i18n.t('A new transcript has started. The old one is kept in your list.'), this.i18n.t('Started again'));
        if (!this.current(id)) return; // the user already went elsewhere: do not pull them back
        this.menu.set(null);
        this.goToJob(j.id);
      },
      error: (e) => {
        this.rerunning.set(false);
        this.toast.error(errorDetail(e, this.i18n.t('Could not start.')), this.i18n.t('Could not start'));
      },
    });
  }

  applyStyle() {
    const j = this.job();
    if (!j || this.restyling()) return;
    this.restyling.set(true);
    this.api.patchJob(j.id, { output_script: this.rerunOutputScript, romanizer: this.rerunRomanizer }).subscribe({
      next: (updated) => {
        if (!this.current(j.id)) return;
        this.restyling.set(false);
        this.job.set(updated);
        this.menu.set(null);
        this.toast.success(this.i18n.t('Style updated using the saved recognition. Edited lines are kept.'), this.i18n.t('Style updated'));
      },
      error: (e) => {
        if (!this.current(j.id)) return;
        this.restyling.set(false);
        this.toast.error(errorDetail(e, this.i18n.t('Could not change transcript style.')), this.i18n.t('Style unchanged'));
      },
    });
  }

  remove() {
    const j = this.job();
    this.menu.set(null);
    if (!j || this.deleting()) return;
    if (!confirm(this.i18n.t('Delete "{title}"? This cannot be undone.', { title: j.title }))) return;
    this.deleting.set(true);
    this.api.delete(j.id).subscribe({
      next: () => {
        this.deleting.set(false);
        this.store.remove(j.id);
        this.toast.success(this.i18n.t('“{title}” was deleted.', { title: j.title }), this.i18n.t('Deleted'));
        // replace this page in the history: Back must not lead to a transcript that no longer exists
        if (this.current(j.id)) this.router.navigateByUrl(this.i18n.path('/'), { replaceUrl: true });
      },
      error: (e) => {
        this.deleting.set(false);
        this.toast.error(errorDetail(e, this.i18n.t('Could not delete the transcript.')), this.i18n.t('Not deleted'));
        this.store.refresh();
      },
    });
  }
}
