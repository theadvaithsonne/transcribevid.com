import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { AdSenseConfig } from '../core/ads.config';
import { AdsService } from '../core/ads.service';
import { LogService } from '../core/log.service';
import { IS_BROWSER } from '../core/platform';
import { I18nService } from '../i18n/i18n.service';
import { _t } from '../i18n/mark';
import { TPipe } from '../i18n/t.pipe';

/** The viewport widths where the unit changes (docs/in-browser/spike/adsense.md section 7). */
export const AD_BREAKPOINTS = { rail: 1100, inlineMin: 332 } as const;

export interface AdSize {
  width: number;
  height: number;
  /** which AdSense ad unit (core/ads.config.ts) serves this size */
  slot: keyof AdSenseConfig['slots'];
}

/**
 * CSS reserves 300x600 or 300x250 in the sidebar and 300x250 below the page. A hidden box measures zero.
 * Choose the unit from those dimensions just before the first request.
 */
export function adSizeFor(viewportWidth: number, upTo: number, boxHeight: number): AdSize | null {
  if (viewportWidth < AD_BREAKPOINTS.inlineMin || boxHeight < 250) return null;
  if (viewportWidth >= upTo && viewportWidth < AD_BREAKPOINTS.rail) return null;
  if (viewportWidth >= AD_BREAKPOINTS.rail && boxHeight >= 600) return { width: 300, height: 600, slot: 'rail300' };
  return { width: 300, height: 250, slot: 'inline300' };
}

/** reserved: the empty box (no ad requested); pending: an `ins` was pushed; filled / unfilled: Google's `data-ad-status`; failed: push threw */
export type AdSlotState = 'reserved' | 'pending' | 'filled' | 'unfilled' | 'failed';

/**
 * The neutral line inside an empty box: a plain fact about the product that is already translated everywhere. It says nothing about ads
 * (Google's rules name "support us" wording among the things not to say to visitors about ads), is not clickable, is not dressed as an
 * ad and puts no pressure on an ad blocker.
 */
export const HOUSE_NOTE = _t('Your file never leaves your device.');

/**
 * One manual AdSense unit in a box of fixed size, reserved before anything loads (no layout shift, also in the prerendered
 * HTML). The `ins` is created in the browser only, once per instance, when the box is near the viewport, has enough
 * width, the page may show ads (`AdsService.live`: configured ids, an ad page, nothing being
 * transcribed) and the viewport has a size for this placement. It is pushed exactly once and removed again on destroy;
 * a new page view gets a new instance. Until then, or when the unit stays unfilled or the script is blocked, the box shows
 * the house note. "Advertisements" labels the box only while it holds an ad.
 */
@Component({
  selector: 'app-ad-slot',
  imports: [TPipe],
  template: `
    <span class="ad-label" [class.on]="state() === 'filled'" aria-hidden="true">{{ 'Advertisements' | t }}</span>
    <div class="ad-box" #box [class.has-ins]="state() === 'pending' || state() === 'filled'">
      <div class="ad-ins" #insHost></div>
      @if (noteShown()) {
        <p class="ad-note">{{ note | t }}</p>
      }
    </div>
  `,
  // (the box is always in the DOM so `insHost` exists; `.off` hides it entirely where this edition or page has no ads)
  styles: `
    :host {
      display: none;
      contain: layout paint;
      width: 300px;
      margin: 96px auto;
    }
    /* an edition without ads (local / self-hosted), or not an ad page: nothing at all, not even the house note */
    :host(.off) {
      display: none !important;
    }
    /* The requested unit remains in the layout on resize, including across the mobile breakpoint. */
    :host(.requested) { display: block; }
    :host(.size-rail300) .ad-box { min-height: 600px; }
    @media (min-width: 332px) and (max-width: 1099.98px) {
      :host(.upto-1100) {
        display: block;
      }
    }
    @media (min-width: 332px) and (max-width: 999.98px) {
      :host(.upto-1000) {
        display: block;
      }
    }
    @media (min-width: 1100px) and (min-height: 380px) {
      :host { margin: 0 auto; }
      :host .ad-label { height: 16px; padding-bottom: 0; }
      @container ad-scrollport (height >= 266px) {
        :host { display: block; }
      }
      @container ad-scrollport (height >= 616px) {
        :host(:not(.size-inline300)) .ad-box { min-height: 600px; }
      }
      @container ad-scrollport (height >= 648px) {
        :host { padding-block-start: 16px; }
      }
      @media (hover: hover) and (pointer: fine) {
        @container ad-scrollport (height >= 266px) {
          :host(:not(.size-rail300)) { position: sticky; inset-block-start: 0; }
        }
        @container ad-scrollport (height >= 616px) {
          :host { position: sticky; inset-block-start: 0; }
        }
      }
    }
    .ad-label {
      display: block;
      height: 22px;
      padding-bottom: 6px;
      font-size: 12px;
      line-height: 16px;
      letter-spacing: 0.02em;
      color: var(--muted);
      visibility: hidden;
    }
    .ad-label.on {
      visibility: visible;
    }
    .ad-box {
      position: relative;
      overflow: hidden; /* never wider than the page: no sideways scrolling on a narrow phone */
      min-height: 250px;
      box-shadow: inset 0 0 0 1px var(--line);
      border-radius: var(--r-md);
    }
    /* Google's creatives do not follow the theme: a neutral light card under them in both themes */
    .ad-box.has-ins {
      box-shadow: none;
      border-radius: 0;
      background: #f4f4f4;
    }
    .ad-ins {
      display: block;
      width: 100%;
      line-height: 0;
    }
    .ad-note {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0;
      padding: 16px;
      text-align: center;
      font-size: var(--fs-sm);
      line-height: 1.5;
      color: var(--muted);
    }
    /* "Use less data": no ad request (the box has no width), the note stays */
    @media (prefers-reduced-data: reduce) {
      :host(:not(.requested)) .ad-ins {
        display: none;
      }
    }
    /* PDF export and printing: no ad and no empty box on paper */
    @media print {
      :host {
        display: none !important;
      }
    }
  `,
  host: {
    '[class]': 'hostClass()',
    '[attr.role]': "on() ? 'complementary' : null",
    '[attr.aria-label]': "on() ? adLabel() : null",
    '[attr.aria-hidden]': "on() ? null : 'true'",
    '[attr.data-ad-state]': 'state()',
  },
})
export class AdSlot {
  /** The end of the inline width range. Home keeps its gap from 1000 to 1099 px. */
  readonly upTo = input<number>(AD_BREAKPOINTS.rail);

  private ads = inject(AdsService);
  private log = inject(LogService);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private doc = inject(DOCUMENT);
  private browser = inject(IS_BROWSER);
  private box = viewChild.required<ElementRef<HTMLElement>>('box');
  private insHost = viewChild.required<ElementRef<HTMLElement>>('insHost');

  private i18n = inject(I18nService);
  readonly note = HOUSE_NOTE;
  /** the unit's accessible name, in the page's language */
  readonly adLabel = computed(() => this.i18n.t('Advertisement'));
  readonly state = signal<AdSlotState>('reserved');
  /** the box is (nearly) in view */
  private readonly near = signal(false);
  /** this page reserves ad space at all (an edition with ads, an ad page) */
  readonly on = computed(() => this.ads.reserved());
  private readonly selectedSlot = signal<AdSize['slot'] | null>(null);
  readonly hostClass = computed(() => {
    const slot = this.selectedSlot();
    return `upto-${this.upTo()}${slot ? ` requested size-${slot}` : ''}${this.on() ? '' : ' off'}`;
  });
  /** the house note: in an empty box, after "unfilled", when the push failed, or while waiting for a script that was blocked */
  readonly noteShown = computed(() => {
    const s = this.state();
    if (s === 'filled') return false;
    if (s === 'pending') return this.ads.blocked();
    return true;
  });

  private ins: HTMLElement | null = null;
  private io?: IntersectionObserver;
  private mo?: MutationObserver;
  private idleId?: number;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    afterNextRender(() => this.init());
    effect(() => {
      if (this.ads.live() && this.near()) untracked(() => this.request());
    });
    inject(DestroyRef).onDestroy(() => this.teardown());
  }

  /** Browser only (afterNextRender never runs while prerendering). */
  private init() {
    const w = this.doc.defaultView;
    if (!this.browser || !w) return;
    if (w.innerWidth < AD_BREAKPOINTS.rail) {
      this.observeSlot();
    } else if (typeof w.requestIdleCallback === 'function') {
      this.idleId = w.requestIdleCallback(() => this.observeSlot(), { timeout: 2000 });
    } else {
      this.timer = setTimeout(() => this.observeSlot(), 200);
    }
  }

  private observeSlot() {
    if (typeof IntersectionObserver === 'undefined') {
      this.near.set(true);
      return;
    }
    // `main` is the scrolling area of the shell: measure against it so the 300 px look-ahead applies there
    const root = this.host.nativeElement.closest('main');
    this.io = new IntersectionObserver(
      (entries) => this.near.set(entries.some((e) => e.isIntersecting)),
      { root, rootMargin: '300px 0px' },
    );
    this.io.observe(this.host.nativeElement);
  }

  /** Creates this instance's one `ins` and pushes it once. */
  private request() {
    const w = this.doc.defaultView;
    if (this.ins || !w || this.state() !== 'reserved') return;
    const size = adSizeFor(w.innerWidth, this.upTo(), this.box().nativeElement.clientHeight);
    if (!size) return;
    const box = this.insHost().nativeElement;
    // a hidden box (print, "use less data", CSS hid it at this width) must never get a push: Google would mark it done
    // with no ad, or throw "No slot size for availableWidth=0"
    if (box.clientWidth < size.width) return;
    const { width, height, slot } = size;
    this.io?.disconnect();
    this.selectedSlot.set(slot);
    const ins = this.doc.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'inline-block';
    ins.style.width = `${width}px`;
    ins.style.height = `${height}px`;
    ins.setAttribute('data-ad-client', this.ads.config.client);
    ins.setAttribute('data-ad-slot', this.ads.config.slots[slot]);
    // a general-audience site: "unspecified" stated explicitly, so a change of policy is a one-line edit (adsense.md section 11)
    ins.setAttribute('data-tag-for-age-treatment', '0');
    box.appendChild(ins);
    this.ins = ins;
    this.state.set('pending');
    if (typeof MutationObserver !== 'undefined') {
      this.mo = new MutationObserver(() => this.readStatus());
      this.mo.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
    }
    this.ads.noteRequest();
    this.ads.ensureLoader().catch(() => this.log.info('The ad script could not be loaded (blocked or offline); the page works the same.'));
    if (!this.ads.push()) {
      ins.style.display = 'none';
      this.state.set('failed');
      this.log.warn('An ad slot could not be filled (adsbygoogle.push threw).');
    }
  }

  private readStatus() {
    const s = this.ins?.getAttribute('data-ad-status');
    if (s === 'filled') {
      this.state.set('filled');
      this.mo?.disconnect();
    } else if (s === 'unfilled' || s === 'unfill-optimized') {
      // the box keeps its size (no shift) and shows the house note instead of a blank space
      if (this.ins) this.ins.style.display = 'none';
      this.state.set('unfilled');
      this.mo?.disconnect();
    }
  }

  private teardown() {
    this.io?.disconnect();
    this.mo?.disconnect();
    clearTimeout(this.timer);
    const w = this.doc.defaultView;
    if (this.idleId !== undefined && w && typeof w.cancelIdleCallback === 'function') w.cancelIdleCallback(this.idleId);
    // only this instance's own element, never every ins.adsbygoogle on the page
    this.ins?.remove();
    this.ins = null;
  }
}
