import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { IS_BROWSER } from './platform';

const KEY = 'vt-tidy';

/**
 * The two "tidy text" switches of the transcript page (filler sounds, readable paragraphs; engine/export/tidy.ts).
 * One shared state, because the transcript list shows the tidy text and the job page downloads it. Both start off and are
 * remembered for the session only (sessionStorage, like the upload options), never in a cookie or on a server.
 */
@Injectable({ providedIn: 'root' })
export class TidyService {
  private browser = inject(IS_BROWSER);

  /** remove filler sounds ("um", "uh") */
  readonly fillers = signal(false);
  /** join the short lines into paragraphs */
  readonly paragraphs = signal(false);
  /** at least one switch is on */
  readonly active = computed(() => this.fillers() || this.paragraphs());

  constructor() {
    this.restore();
    effect(() => {
      const saved = { fillers: this.fillers(), paragraphs: this.paragraphs() };
      if (!this.browser) return;
      try {
        sessionStorage.setItem(KEY, JSON.stringify(saved));
      } catch {
        /* private mode: the choice is just not remembered */
      }
    });
  }

  private restore() {
    if (!this.browser) return;
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as { fillers?: unknown; paragraphs?: unknown } | null;
      this.fillers.set(saved?.fillers === true);
      this.paragraphs.set(saved?.paragraphs === true);
    } catch {
      /* nothing saved, or storage is blocked: both stay off */
    }
  }
}
