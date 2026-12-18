import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../i18n/i18n.service';
import { AdSlot } from './ad-slot';

/** Desktop ad column inside the page scroller, with space on both sides of the unit. */
@Component({
  selector: 'app-ad-rail',
  imports: [AdSlot],
  template: `<app-ad-slot placement="rail" />`,
  host: { role: 'complementary', '[attr.aria-label]': 'label()' },
  styles: `
    :host {
      display: block;
      padding: 0 39px 16px;
    }
    @container ad-scrollport (height >= 648px) {
      :host { padding-block-start: 16px; }
    }
    @media print {
      :host {
        display: none !important;
      }
    }
  `,
})
export class AdRail {
  private i18n = inject(I18nService);
  /** the column's accessible name, in the page's language */
  readonly label = computed(() => this.i18n.t('Advertisement'));
}
