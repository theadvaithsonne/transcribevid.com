import { NgTemplateOutlet } from '@angular/common';
import { Component, DestroyRef, ElementRef, HostListener, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AdsService } from './core/ads.service';
import { ApiService } from './core/api.service';
import { Translate, fmtEta, fmtTime, timeAgo } from './core/format';
import { errorDetail } from './core/http-error';
import { JobsStore } from './core/jobs.store';
import { LiveCount } from './core/live-count';
import { JobSummary } from './core/models';
import { SessionService } from './core/session.service';
import { SiteService, TAGLINE } from './core/site.service';
import { IS_BROWSER } from './core/platform';
import { COUNTER_URL, StatsService } from './core/stats.service';
import { ThemeService } from './core/theme.service';
import { FOOTER_TOOLS } from './features/tool-pages/tool-pages.list';
import { AdRail } from './shared/ad-rail';
import { I18nService } from './i18n/i18n.service';
import { LanguageSwitcher } from './i18n/language-switcher';
import { LocaleHintBar } from './i18n/locale-hint-bar';
import { DEFAULT_LOCALE } from './i18n/locales';
import { _t } from './i18n/mark';
import { RichText } from './i18n/rich-text';
import { LocalePathPipe, TPipe } from './i18n/t.pipe';
import { AdSlot } from './shared/ad-slot';
import { Logo } from './shared/logo';
import { SISTER_LINKS, SISTER_TITLE } from './shared/sister-site';
import { ToolLabelPipe } from './shared/tool-label';
import { Toasts } from './shared/toasts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgTemplateOutlet, Logo, Toasts, AdRail, AdSlot, LanguageSwitcher, LocaleHintBar, RichText, TPipe, LocalePathPipe, ToolLabelPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  store = inject(JobsStore);
  theme = inject(ThemeService);
  site = inject(SiteService);
  session = inject(SessionService);
  stats = inject(StatsService);
  /** where ads may appear: the right-hand rail on ad pages (wide windows), and the consent link in the footer */
  ads = inject(AdsService);
  private api = inject(ApiService);
  private router = inject(Router);
  private i18n = inject(I18nService);
  private counterUrl = inject(COUNTER_URL);
  private browser = inject(IS_BROWSER);
  private live = inject(LiveCount);
  /** pages open right now, for the header ("3 online now"): the pill exists once the page is up, shows "…" until the first answer, and is gone if the Worker cannot be read */
  readonly liveOn = computed(() => this.live.active() !== undefined);
  readonly liveLoading = computed(() => this.live.active() === null);
  readonly liveNum = computed(() => {
    const n = this.live.active();
    return typeof n === 'number' ? this.stats.format(n) : '…';
  });
  /** "3 online now": the accessible name; the tooltip adds that visitors' browsers report it */
  readonly liveLabel = computed(() => `${this.liveNum()} ${this.i18n.t('online now')}`);
  readonly liveTitle = computed(() => this.i18n.t("{label}, as reported by visitors' browsers", { label: this.liveLabel() }));
  /** the language service's translate, for the helpers that take one (fmtEta, timeAgo, errorDetail) */
  private readonly tr: Translate = (key, params) => this.i18n.t(key, params);

  /** The mobile menu sheet (narrow windows) and the desktop "Transcripts" popover. */
  menuOpen = signal(false);
  popOpen = signal(false);
  deleting = signal(false);
  readonly tagline = TAGLINE;
  /** the link to the owner's other free tool (shared/sister-site.ts): public website only, never the self-hosted edition */
  readonly sister = computed(() => (this.site.inBrowser() ? SISTER_LINKS[this.i18n.locale()] : null));
  readonly sisterTitle = SISTER_TITLE;
  readonly onHome = computed(() => this.i18n.page() === '/');
  /** the header has room beside the logo for the link and its intro (otherwise it shows under the name) */
  readonly promoFits = signal(false);
  private spacer = viewChild<ElementRef<HTMLElement>>('spacer');
  private promo = viewChild<ElementRef<HTMLElement>>('promo');
  readonly year = new Date().getFullYear();
  /** the page is shown in a translation (written with AI): the end of the page says so, with a way to report a mistake */
  readonly translated = computed(() => this.i18n.locale() !== DEFAULT_LOCALE);
  /** the keyword landing pages: linked from the footer so every page links to them */
  /** the footer pages (`footer: true`) that exist in the page's language, linked from every page (the rest are one click away on "All tools") */
  readonly tools = computed(() => FOOTER_TOOLS.filter((t) => this.i18n.isAvailable(this.i18n.locale(), t.path)));

  private popWrap = viewChild<ElementRef<HTMLElement>>('popWrap');
  private popBtn = viewChild<ElementRef<HTMLButtonElement>>('popBtn');
  private menuBtn = viewChild<ElementRef<HTMLButtonElement>>('menuBtn');

  /** This visitor's transcripts, newest first. */
  jobs = computed(() => [...this.store.jobs()].sort((a, b) => b.created_at - a.created_at));
  /** Something is still being processed: the header button shows a pulsing dot. */
  busy = computed(() => this.jobs().some((j) => j.status === 'running' || j.status === 'queued'));
  /** The popover only exists while there is something to list. */
  popVisible = computed(() => this.popOpen() && this.jobs().length > 0);

  /** What happens to the data, worded for where the files really go (shown in full as a tooltip). */
  sessionNote = computed(() => {
    const h = this.store.health();
    if (!h) return '';
    const t = (key: string, params?: Record<string, string | number>) => this.i18n.t(key, params);
    const idle = this.site.idleText();
    if (this.site.inBrowser()) {
      return idle
        ? t('Your files never leave this device. Transcripts are kept in this browser only and deleted automatically after {idle} of inactivity, or when you press "Delete my data now". Export what you need before you leave.', { idle })
        : t('Your files never leave this device. Transcripts are kept in this browser only and deleted automatically when the session ends, or when you press "Delete my data now". Export what you need before you leave.');
    }
    if (this.site.isPublic()) {
      return idle
        ? t('Your files and transcripts are kept only for this session and deleted automatically after {idle} of inactivity, or when you press "Delete my data now". No account, no tracking, one essential session cookie. Export what you need before you leave.', { idle })
        : t('Your files and transcripts are kept only for this session and deleted automatically when it ends, or when you press "Delete my data now". No account, no tracking, one essential session cookie. Export what you need before you leave.');
    }
    return h.persistent === false ? t('Session only — nothing is saved. Closing the app erases all transcripts. Export what you need.') : '';
  });

  /** The one quiet line next to "Delete my data now". */
  dataNote = computed(() => {
    if (!this.sessionNote()) return '';
    if (this.site.inBrowser()) return this.i18n.t('Stored on this device only, never uploaded.');
    return this.site.isPublic() ? this.i18n.t('Kept only for this session, then deleted automatically.') : this.i18n.t('Session only — nothing is saved.');
  });

  fmtTime = fmtTime;
  fmtEta = (sec: number | null | undefined) => fmtEta(sec, this.tr);
  timeAgo = (epochSeconds: number) => timeAgo(epochSeconds, this.tr);

  /** true on a transcript page: it shows its own full-page "session ended" message, so the shell banner stays away */
  readonly onJobPage = signal(false);

  constructor() {
    // The room beside the logo changes with the window, the language and the counters' numbers, so it is measured:
    // the link there is out of the flow (it never pushes anything), and is shown only while it fits.
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      const spacer = this.spacer()?.nativeElement;
      const promo = this.promo()?.nativeElement;
      if (!spacer || !promo || typeof ResizeObserver === 'undefined') return;
      const watch = new ResizeObserver(() => this.promoFits.set(promo.offsetWidth > 0 && spacer.offsetWidth >= promo.offsetWidth + 4));
      watch.observe(spacer);
      watch.observe(promo);
      destroyed.onDestroy(() => watch.disconnect());
    });
    // any navigation (a row, a link, back/forward) closes whatever is open
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        // a transcript page: /jobs/<id>, or /<language>/jobs/<id>
        this.onJobPage.set(/^\/(?:[a-z]{2}\/)?jobs\//.test((e as NavigationEnd).urlAfterRedirects));
        this.closeAll();
      });
    // The live-visitor signal (core/presence.ts): its own small download right after the first render, so it never delays the
    // first paint. The header pill appears at once with "…" and the number follows as soon as the Worker has answered. Only the
    // public website has a counter address; the local / self-hosted edition and the prerender have none, so nothing starts there.
    if (this.browser && this.counterUrl) {
      afterNextRender(() => {
        this.live.active.set(null);
        setTimeout(() => import('./core/presence').then((m) => m.startPresence(this.counterUrl, window, (n) => this.live.active.set(n))).catch(() => this.live.active.set(undefined)), 300);
      });
    }
  }

  /**
   * Light/dark switch. The `theme-switching` class on <html> lets the global styles turn transitions off for the
   * moment of the switch, so every colour changes at once instead of fading piece by piece.
   */
  toggleTheme() {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    this.theme.toggle();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
  }

  statusLabel(j: JobSummary) {
    switch (j.status) {
      case 'queued':
        return this.i18n.t('Queued');
      case 'running':
        return j.phase === 'transcribing' ? this.i18n.t('Transcribing {n}%', { n: Math.round(j.progress * 100) }) : this.i18n.t('Starting…');
      case 'error':
        return this.i18n.t('Failed');
      case 'cancelled':
        return this.i18n.t('Cancelled');
      default:
        return fmtTime(j.duration);
    }
  }

  // ------------------------------------------------------------------ popover + mobile sheet
  togglePop() {
    if (this.popVisible()) return this.closePop();
    this.menuOpen.set(false);
    this.popOpen.set(true);
    setTimeout(() => this.popWrap()?.nativeElement.querySelector<HTMLElement>('.item')?.focus());
  }

  closePop(restoreFocus = true) {
    if (!this.popOpen()) return;
    this.popOpen.set(false);
    if (restoreFocus) this.popBtn()?.nativeElement.focus();
  }

  toggleMenu() {
    if (this.menuOpen()) return this.closeMenu();
    this.popOpen.set(false);
    this.menuOpen.set(true);
    setTimeout(() => document.querySelector<HTMLElement>('#mobile-menu .sheet-link')?.focus());
  }

  closeMenu(restoreFocus = true) {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    if (restoreFocus) this.menuBtn()?.nativeElement.focus();
  }

  closeAll() {
    this.popOpen.set(false);
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.popOpen()) this.closePop();
    else if (this.menuOpen()) this.closeMenu();
  }

  /** A click anywhere outside the popover closes it (clicks on the button itself are its own toggle). */
  @HostListener('document:click', ['$event'])
  onDocumentClick(ev: Event) {
    if (!this.popOpen()) return;
    if (this.popWrap()?.nativeElement.contains(ev.target as Node)) return;
    this.closePop(false);
  }

  /** Tabbing out of the popover closes it as well. */
  onPopFocusOut(ev: FocusEvent) {
    const next = ev.relatedTarget as Node | null;
    if (this.popOpen() && next && !this.popWrap()?.nativeElement.contains(next)) this.closePop(false);
  }

  /**
   * A file dropped slightly outside the upload drop zone would make the browser navigate to it (and abort a
   * running upload), so cancel the default for file drags anywhere in the window. Other drags (selected text
   * into an input) are left alone.
   */
  @HostListener('window:dragover', ['$event'])
  @HostListener('window:drop', ['$event'])
  blockFileNavigation(ev: DragEvent) {
    if (ev.dataTransfer?.types?.includes('Files')) ev.preventDefault();
  }

  /** The in-browser engine works in this tab: closing or reloading it would stop a transcription, so ask first. */
  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(ev: BeforeUnloadEvent) {
    if (!this.site.inBrowser() || !this.busy()) return;
    ev.preventDefault();
    ev.returnValue = '';
  }

  /** "Skip to main content": a plain #fragment link would navigate to the base href, so move the focus ourselves. */
  skipToContent(ev: Event) {
    ev.preventDefault();
    const main = document.getElementById('main');
    main?.focus();
    main?.scrollIntoView?.({ block: 'start' });
  }

  /**
   * "Privacy and cookie settings" (footer, ad pages, once ads are configured): re-opens Google's consent message so the
   * visitor can change the choice made there. Google's consent tool comes with the ad script; if it cannot load (an ad
   * blocker), say so plainly: then no ad and no ad cookie is loaded either.
   */
  openPrivacySettings() {
    void this.ads.openPrivacySettings().then((ok) => {
      if (!ok)
        this.store.notify(
          this.i18n.t("Google's consent tool could not be loaded, probably because an ad blocker or the network stopped it. Without it no ads and no ad cookies are loaded."),
          'info',
          this.i18n.t('Privacy and cookie settings'),
        );
    });
  }

  // ------------------------------------------------------------------ data
  /**
   * Wipes every transcript and uploaded file of this visitor (on the server, or in this browser), then resets the page.
   * The browser edition also offers to delete the downloaded speech models (large files, not personal data).
   */
  deleteMyData() {
    if (this.deleting()) return;
    const local = this.site.inBrowser();
    const t = (key: string) => this.i18n.t(key);
    const what = local ? t('Delete all your transcripts and the files kept in this browser now?') : t('Delete all your transcripts and uploaded files now?');
    if (!confirm(`${what}\n\n${t('This cannot be undone. Export anything you want to keep first.')}`)) return;
    const deleteModels =
      local && confirm(`${t('Also delete the downloaded speech models?')}\n\n${t('They are downloaded again the next time you transcribe.')}`);
    this.deleting.set(true);
    this.api.deleteSession(local ? { deleteModels } : undefined).subscribe({
      next: () => {
        this.deleting.set(false);
        this.session.reset();
        this.store.clearAll();
        if (deleteModels) this.store.refreshModels();
        this.closeAll();
        this.router.navigateByUrl(this.i18n.path('/'));
        this.store.notify(
          local ? t('Your transcripts and files were removed from this device.') : t('Your transcripts and files were removed from the server.'),
          'success',
          t('All your data was deleted'),
        );
      },
      error: (e) => {
        this.deleting.set(false);
        this.store.notify(errorDetail(e, _t('Could not delete your data.'), this.tr));
        this.store.refresh();
      },
    });
  }

  remove(ev: Event, j: JobSummary) {
    ev.preventDefault();
    ev.stopPropagation();
    const run = j.status === 'running';
    const msg = run ? this.i18n.t('Cancel "{title}"?', { title: j.title }) : this.i18n.t('Delete "{title}" and its transcript?', { title: j.title });
    if (!confirm(msg)) return;
    // a deleted transcript is gone, so leave its page; a cancelled one still exists (it shows "Cancelled"), so stay on it
    const done = () => {
      this.store.refresh();
      if (!run && this.router.url.includes(j.id)) this.router.navigateByUrl(this.i18n.path('/'));
    };
    // e.g. 409 "Cancel the running job first." when the list was stale; resync the list either way
    const fail = (e: unknown) => {
      this.store.notify(errorDetail(e, run ? _t('Could not cancel the transcript.') : _t('Could not delete the transcript.'), this.tr));
      this.store.refresh();
    };
    if (run) this.api.cancel(j.id).subscribe({ next: done, error: fail });
    else
      this.api.delete(j.id).subscribe({
        next: () => {
          this.store.remove(j.id);
          done();
        },
        error: fail,
      });
  }
}
