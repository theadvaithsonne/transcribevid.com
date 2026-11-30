import { Locale } from '../i18n/locales';

/**
 * The owner's other free tool, linked from the header, the footer and the phone menu of the public website: the same
 * language on freeresizeimageonline.com. Kept here (not in the dictionaries) because the address and the label belong
 * together. Labels stay short so they fit under the wordmark on a 320 px phone.
 *
 * Search engines: only the header link of a home page is an ordinary link; every repeated copy is `nofollow`, so a link
 * that sits in the page template is never read as an attempt to pass ranking.
 */
export interface SisterLink {
  href: string;
  label: string;
}

const SITE = 'https://freeresizeimageonline.com';
const at = (path: string, label: string): SisterLink => ({ href: `${SITE}${path}`, label });

export const SISTER_LINKS: Readonly<Record<Locale, SisterLink>> = {
  en: at('/', 'Free image resizer'),
  es: at('/es/', 'Reducir fotos gratis'),
  pt: at('/pt-br/', 'Reduzir fotos grátis'),
  fr: at('/fr/', 'Réduire une photo'),
  de: at('/de/', 'Bilder gratis ändern'),
  it: at('/it/', 'Riduci foto gratis'),
  id: at('/id/', 'Ubah ukuran foto'),
  ja: at('/ja/', '無料の画像リサイズ'),
  ko: at('/ko/', '무료 사진 줄이기'),
  th: at('/th/', 'ย่อขนาดรูปฟรี'),
  vi: at('/vi/', 'Nén ảnh miễn phí'),
  tr: at('/tr/', 'Ücretsiz foto küçült'),
  hi: at('/hi/', 'मुफ़्त फोटो रिसाइज़'),
  bn: at('/bn/', 'ফ্রি ছবি রিসাইজ'),
  ar: at('/ar/', 'تصغير الصور مجانًا'),
  ur: at('/ur/', 'تصویر چھوٹی کریں'),
};

export const SISTER_TITLE = 'freeresizeimageonline.com';
