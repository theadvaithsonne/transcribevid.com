import { TOOL_LOADERS } from '../../../i18n/generated';
import { DEFAULT_LOCALE, Locale } from '../../../i18n/locales';
import { ToolPageContent } from '../tool-page.model';

type Loader = () => Promise<{ CONTENT: ToolPageContent }>;

/**
 * The text of every tool page, by route path (no leading slash), each in a chunk of its own: a visit loads the one page
 * it needs (the route's resolver, tool-content.resolver.ts), not all of them. To add a page: a file here, an entry in
 * tool-pages.list.ts and one line below (a test checks that the three agree).
 */
export const TOOL_CONTENT_LOADERS: Readonly<Record<string, Loader>> = {
  'video-to-text': () => import('./video-to-text'),
  'audio-to-text': () => import('./audio-to-text'),
  'mp4-to-text': () => import('./mp4-to-text'),
  'mp3-to-text': () => import('./mp3-to-text'),
  'srt-subtitle-generator': () => import('./srt-subtitle-generator'),
  'voice-recording-to-text': () => import('./voice-recording-to-text'),
  'wav-to-text': () => import('./wav-to-text'),
  'm4a-to-text': () => import('./m4a-to-text'),
  'webm-to-text': () => import('./webm-to-text'),
  'mov-to-text': () => import('./mov-to-text'),
  'whatsapp-voice-message-to-text': () => import('./whatsapp-voice-message-to-text'),
  'meeting-recording-to-text': () => import('./meeting-recording-to-text'),
  'lecture-to-text': () => import('./lecture-to-text'),
  'podcast-transcript-generator': () => import('./podcast-transcript-generator'),
  'interview-transcription': () => import('./interview-transcription'),
  'vtt-subtitle-generator': () => import('./vtt-subtitle-generator'),
  'youtube-subtitle-generator': () => import('./youtube-subtitle-generator'),
  'hindi-audio-to-text': () => import('./hindi-audio-to-text'),
  'hinglish-transcription': () => import('./hinglish-transcription'),
  'translate-audio-to-english': () => import('./translate-audio-to-english'),
  'spanish-audio-to-text': () => import('./spanish-audio-to-text'),
  'portuguese-audio-to-text': () => import('./portuguese-audio-to-text'),
  'french-audio-to-text': () => import('./french-audio-to-text'),
  'german-audio-to-text': () => import('./german-audio-to-text'),
  'arabic-audio-to-text': () => import('./arabic-audio-to-text'),
  'urdu-audio-to-text': () => import('./urdu-audio-to-text'),
  'bengali-audio-to-text': () => import('./bengali-audio-to-text'),
  'indonesian-audio-to-text': () => import('./indonesian-audio-to-text'),
  'turkish-audio-to-text': () => import('./turkish-audio-to-text'),
  'japanese-audio-to-text': () => import('./japanese-audio-to-text'),
  'italian-audio-to-text': () => import('./italian-audio-to-text'),
  'korean-audio-to-text': () => import('./korean-audio-to-text'),
  'thai-audio-to-text': () => import('./thai-audio-to-text'),
  'vietnamese-audio-to-text': () => import('./vietnamese-audio-to-text'),
  'ukrainian-audio-to-text': () => import('./ukrainian-audio-to-text'),
  'telugu-audio-to-text': () => import('./telugu-audio-to-text'),
  'tamil-audio-to-text': () => import('./tamil-audio-to-text'),
  'tagalog-audio-to-text': () => import('./tagalog-audio-to-text'),
  'swedish-audio-to-text': () => import('./swedish-audio-to-text'),
  'russian-audio-to-text': () => import('./russian-audio-to-text'),
  'romanian-audio-to-text': () => import('./romanian-audio-to-text'),
  'punjabi-audio-to-text': () => import('./punjabi-audio-to-text'),
  'polish-audio-to-text': () => import('./polish-audio-to-text'),
  'persian-audio-to-text': () => import('./persian-audio-to-text'),
  'norwegian-audio-to-text': () => import('./norwegian-audio-to-text'),
  'marathi-audio-to-text': () => import('./marathi-audio-to-text'),
  'malayalam-audio-to-text': () => import('./malayalam-audio-to-text'),
  'malay-audio-to-text': () => import('./malay-audio-to-text'),
  'kannada-audio-to-text': () => import('./kannada-audio-to-text'),
  'hungarian-audio-to-text': () => import('./hungarian-audio-to-text'),
  'hebrew-audio-to-text': () => import('./hebrew-audio-to-text'),
  'gujarati-audio-to-text': () => import('./gujarati-audio-to-text'),
  'greek-audio-to-text': () => import('./greek-audio-to-text'),
  'finnish-audio-to-text': () => import('./finnish-audio-to-text'),
  'dutch-audio-to-text': () => import('./dutch-audio-to-text'),
  'danish-audio-to-text': () => import('./danish-audio-to-text'),
  'czech-audio-to-text': () => import('./czech-audio-to-text'),
  'chinese-audio-to-text': () => import('./chinese-audio-to-text'),
  'catalan-audio-to-text': () => import('./catalan-audio-to-text'),
  'translate-hindi-audio-to-english': () => import('./translate-hindi-audio-to-english'),
  'subtitle-generator-for-reels': () => import('./subtitle-generator-for-reels'),
  'whatsapp-voice-note-to-text': () => import('./whatsapp-voice-note-to-text'),
  'podcast-to-text': () => import('./podcast-to-text'),
  'speech-to-text': () => import('./speech-to-text'),
  'whisper-online': () => import('./whisper-online'),
  'avi-to-text': () => import('./avi-to-text'),
  'mkv-to-text': () => import('./mkv-to-text'),
  'flac-to-text': () => import('./flac-to-text'),
  'ogg-to-text': () => import('./ogg-to-text'),
  'call-recording-to-text': () => import('./call-recording-to-text'),
  'research-interview-transcription': () => import('./research-interview-transcription'),
  'transcribe-video-to-text': () => import('./transcribe-video-to-text'),
  'private-transcription': () => import('./private-transcription'),
  'turboscribe-alternative': () => import('./turboscribe-alternative'),
  'otter-ai-alternative': () => import('./otter-ai-alternative'),
  'notta-alternative': () => import('./notta-alternative'),
};

/**
 * The text of one page in a language (English by default). A language that has no text for the page gets the English text:
 * the router never offers such a page under a translated address (i18n/availability), this is only a safety net. An unknown
 * address gets the video page's text (the route table only names listed pages).
 */
export async function loadToolContent(slug: string, locale: Locale = DEFAULT_LOCALE): Promise<ToolPageContent> {
  const translated = locale === DEFAULT_LOCALE ? undefined : TOOL_LOADERS[locale]?.[slug];
  if (translated) return (await translated()).CONTENT;
  const load = TOOL_CONTENT_LOADERS[slug] ?? TOOL_CONTENT_LOADERS['video-to-text'];
  return (await load()).CONTENT;
}

/** Every page's text by slug (for tests and checks: loads them all). */
export async function loadAllToolContent(): Promise<Record<string, ToolPageContent>> {
  const entries = await Promise.all(Object.keys(TOOL_CONTENT_LOADERS).map(async (slug) => [slug, await loadToolContent(slug)] as const));
  return Object.fromEntries(entries);
}
