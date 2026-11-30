import { Locale } from '../i18n/locales';

/**
 * The owner's other free tool, linked from the header, the footer and the phone menu of the public website: the same
 * language on freeresizeimageonline.com. Kept here (not in the dictionaries) because the address and the words belong
 * together. In the header it stands beside the logo with `intro` above it; where there is no room for that (phones, some
 * window widths and languages) it goes under the name with `short` in front, so it never reads as a second tagline.
 * Keep labels and `short` brief: together they must fit under the logo and name on a phone.
 *
 * Search engines: only the header link of a home page is an ordinary link; every repeated copy is `nofollow`, so a link
 * that sits in the page template is never read as an attempt to pass ranking.
 */
export interface SisterLink {
  href: string;
  label: string;
  intro: string;
  short: string;
}

const SITE = 'https://freeresizeimageonline.com';
const at = (path: string, label: string, intro: string, short: string): SisterLink => ({ href: `${SITE}${path}`, label, intro, short });

export const SISTER_LINKS: Readonly<Record<Locale, SisterLink>> = {
  en: at('/', 'Free image resizer', 'Explore our other tool:', 'Also try:'),
  es: at('/es/', 'Reducir fotos gratis', 'Prueba otra herramienta:', 'Ver:'),
  pt: at('/pt-br/', 'Reduzir fotos grátis', 'Veja outra ferramenta:', 'Veja:'),
  fr: at('/fr/', 'Réduire une photo', 'Notre autre outil :', 'Aussi :'),
  de: at('/de/', 'Bilder gratis ändern', 'Unser anderes Tool:', 'Neu:'),
  it: at('/it/', 'Riduci foto gratis', 'Il nostro altro tool:', 'Prova:'),
  id: at('/id/', 'Ubah ukuran foto', 'Coba alat kami lainnya:', 'Coba:'),
  ja: at('/ja/', '無料の画像リサイズ', '当サイトの別ツール:', '別:'),
  ko: at('/ko/', '무료 사진 줄이기', '다른 도구 둘러보기:', '추천:'),
  th: at('/th/', 'ย่อขนาดรูปฟรี', 'ลองเครื่องมืออื่นของเรา:', 'ลอง:'),
  vi: at('/vi/', 'Nén ảnh miễn phí', 'Công cụ khác của chúng tôi:', 'Thử:'),
  tr: at('/tr/', 'Ücretsiz foto küçült', 'Diğer aracımız:', 'Dene:'),
  hi: at('/hi/', 'मुफ़्त फोटो रिसाइज़', 'हमारा दूसरा टूल देखें:', 'देखें:'),
  bn: at('/bn/', 'ফ্রি ছবি রিসাইজ', 'আমাদের অন্য টুল দেখুন:', 'দেখুন:'),
  ar: at('/ar/', 'تصغير الصور مجانًا', 'جرّب أداتنا الأخرى:', 'جرّب:'),
  ur: at('/ur/', 'تصویر چھوٹی کریں', 'ہمارا دوسرا ٹول:', 'دیکھیں:'),
};

export const SISTER_TITLE = 'freeresizeimageonline.com';
