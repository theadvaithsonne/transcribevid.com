import { environment } from '../../../environments/environment';
import { _t } from '../../i18n/mark';

/**
 * The keyword landing pages ("tool pages"). Kept in its own tiny file (no page text in here) so the app shell can import
 * it for the footer "Free tools" links, the routes can use it for titles and descriptions, and the related-links
 * component can list it, all without pulling the page content into the first download.
 */
/** How a page is grouped: the footer shows the main pages, the "All free tools" page and "More free tools" use the groups. */
export type ToolGroup = 'core' | 'format' | 'use-case' | 'subtitles' | 'language' | 'compare';

/** What a page pre-selects in the uploader when its drop box hands a file over (the visitor can still change it). */
export interface ToolPreset {
  /** spoken language code, e.g. "hi" (absent = auto-detect) */
  language?: string;
  /** "translate" = English text from speech in any language */
  task?: 'translate';
  /** Hindi written in Roman letters ("hinglish") or the original script */
  output_script?: 'hinglish' | 'original';
}

export interface ToolPageLink {
  /** absolute path, usable as href / routerLink / sitemap entry */
  path: string;
  /** short link text for menus, footers and "more tools" lists */
  label: string;
  /** page name for the browser tab and search results (the brand is appended: "<title> - TranscribeVid") */
  title: string;
  /** meta description (120 to 160 characters) */
  description: string;
  group: ToolGroup;
  /** what the uploader starts with after a file is dropped on this page */
  preset?: ToolPreset;
  /** one of the few pages the footer "Free tools" row links (the rest are reached from the home page and related links) */
  footer?: boolean;
  /**
   * The in-browser edition's title and description, where the server's words are not the whole truth there (or the
   * other way round: "no upload" is only true in the browser). The build picks one set (`TOOL_PAGES`).
   */
  browser?: { title?: string; description?: string };
}

/** Every page with both editions' words. Ordered by group (TOOL_GROUPS), so the flat and the grouped lists read the same. */
export const TOOL_PAGE_ENTRIES: readonly ToolPageLink[] = [
  // ---------------------------------------------------------------- the main tools (the footer row)
  {
    path: '/video-to-text',
    group: 'core',
    label: 'Video to text',
    title: 'Free Video to Text Converter, No Login',
    description:
      'Convert video to text for free. Get an accurate, timestamped transcript in 50+ languages. No login, no daily limit. Download SRT, VTT, TXT or PDF.',
    footer: true,
    browser: {
      title: 'Video to Text: Free, No Upload, No Login',
      description:
        'Convert video to text for free in your browser: nothing is uploaded, no size limit, no login, 50+ languages. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/audio-to-text',
    group: 'core',
    label: 'Audio to text',
    title: 'Audio to Text Converter: Free, Unlimited',
    description:
      'Turn podcasts, interviews and lectures into text. Free audio to text converter with timestamps, 50+ languages and no login. Download TXT, SRT, VTT or PDF.',
    footer: true,
    browser: {
      description:
        'Turn podcasts, interviews and lectures into text. Free audio to text converter with timestamps, 50+ languages, no login, no upload. Download TXT, SRT, VTT, PDF.',
    },
  },
  {
    path: '/mp4-to-text',
    group: 'core',
    label: 'MP4 to text',
    title: 'MP4 to Text: Transcribe MP4 Videos Free',
    description:
      'Convert an MP4 video to text with timestamps. Free, no login, no daily limit, 50+ languages. Download TXT, SRT, VTT, Markdown, JSON or PDF.',
    footer: true,
    browser: {
      title: 'MP4 to Text: Free, No Upload, No Size Limit',
      description:
        'Convert an MP4 video to text with timestamps. Free, no login, no upload, no size limit, 50+ languages. Download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  },
  {
    path: '/mp3-to-text',
    group: 'core',
    label: 'MP3 to text',
    title: 'MP3 to Text Converter: Free Transcripts',
    description:
      'Transcribe an MP3 to text online for free. No login, 50+ languages, a timestamp on every line. Edit the text and download TXT, SRT, VTT or PDF.',
    footer: true,
  },
  {
    path: '/srt-subtitle-generator',
    group: 'core',
    label: 'SRT subtitle generator',
    title: 'Free SRT Subtitle Generator from Video',
    description:
      'Generate an SRT subtitle file from any video or audio for free. Timed to the speech, 50+ languages, no login. Edit the lines, then download SRT or VTT.',
    footer: true,
  },
  {
    path: '/voice-recording-to-text',
    group: 'core',
    label: 'Voice recording to text',
    title: 'Voice Recording to Text: Free Transcriber',
    description:
      'Record your voice in the browser or upload a voice memo and get it as text. Free, no login, 50+ languages. Download TXT, PDF, SRT or Markdown.',
    footer: true,
  },
  {
    path: '/speech-to-text',
    group: 'core',
    label: 'Speech to text',
    title: 'Speech to Text Converter: Free, No Login',
    description:
      'Convert speech to text from any recording or video. Free, no login, no daily limit, 50+ languages. Timestamps, editing, and TXT, SRT, VTT or PDF downloads.',
    browser: {
      title: 'Speech to Text Converter: Free, No Limit',
      description:
        'Convert speech to text from any recording or video. Free, no login, no upload, 50+ languages. Timestamps, editing, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/whisper-online',
    group: 'core',
    label: 'Whisper online',
    title: 'Whisper Online: Free Transcription, No Login',
    description:
      'Use the open Whisper speech model online: add audio or video, get a timestamped transcript in 50+ languages. Free, no login, no install. TXT, SRT, VTT, PDF.',
    browser: {
      description:
        'Run the open Whisper speech model in your browser: add audio or video, get a timestamped transcript in 50+ languages. Free, no login, no upload. TXT, SRT, PDF.',
    },
  },
  {
    path: '/transcribe-video-to-text',
    group: 'core',
    label: 'Transcribe video to text',
    title: 'Transcribe Video to Text Free, No Sign-Up',
    description:
      'Transcribe a video to text for free: no sign-up, no daily limit, 50+ languages. A timestamp on every line. Download TXT, SRT, VTT, PDF, Markdown or JSON.',
    browser: {
      title: 'Transcribe Video to Text: Free, No Upload',
      description:
        'Transcribe a video to text for free: no sign-up, no upload, no size limit, 50+ languages. A timestamp on every line. Download TXT, SRT, VTT, PDF or JSON.',
    },
  },
  // ---------------------------------------------------------------- by file type
  {
    path: '/wav-to-text',
    label: 'WAV to text',
    title: 'WAV to Text Converter: Free, No Login',
    description:
      'Convert a WAV recording to text with timestamps. Free, no login, no daily limit, 50+ languages. Edit the transcript and download TXT, SRT, VTT or PDF.',
    group: 'format',
    browser: {
      title: 'WAV to Text: Free, Nothing Uploaded',
    },
  },
  {
    path: '/m4a-to-text',
    label: 'M4A to text',
    title: 'M4A to Text: Transcribe iPhone Voice Memos',
    description:
      'Convert M4A files, like iPhone voice memos, to text for free. No login, no daily limit, 50+ languages. Timestamps, editing, and TXT, SRT or PDF downloads.',
    group: 'format',
    browser: {
      description:
        'Convert M4A files, like iPhone voice memos, to text for free. No login, no upload, 50+ languages. Timestamps, editing, and TXT, SRT or PDF downloads.',
    },
  },
  {
    path: '/webm-to-text',
    group: 'format',
    label: 'WebM to text',
    title: 'WebM to Text: Free Transcription, No Login',
    description:
      'Convert a WebM video or audio file to text for free. Works with screen and browser recordings, 50+ languages, timestamps. Download TXT, SRT, VTT or PDF.',
    browser: {
      title: 'WebM to Text: Free, Stays on Your Device',
    },
  },
  {
    path: '/mov-to-text',
    group: 'format',
    label: 'MOV to text',
    title: 'MOV to Text: Transcribe iPhone Videos Free',
    description:
      'Transcribe a MOV video from your iPhone or QuickTime for free. No login, 50+ languages, a timestamp on every line. Download TXT, SRT, VTT or PDF.',
  },
  {
    path: '/avi-to-text',
    group: 'format',
    label: 'AVI to text',
    title: 'AVI to Text Converter: Free, No Login',
    description:
      'Convert an AVI video to text for free. Timestamped transcript in 50+ languages, no login, no daily limit. Edit it and download TXT, SRT, VTT or PDF.',
    browser: {
      title: 'AVI to Text Converter: Free, No Upload',
      description:
        'Convert an AVI video to text for free. Timestamped transcript in 50+ languages, no login, no upload. Edit it and download TXT, SRT, VTT or PDF.',
    },
  },
  {
    path: '/mkv-to-text',
    group: 'format',
    label: 'MKV to text',
    title: 'MKV to Text: Transcribe MKV Videos Free',
    description:
      'Transcribe an MKV video for free: screen recordings, talks and films. No login, 50+ languages, a timestamp on every line. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Transcribe an MKV video for free: screen recordings, talks and films. No login, no upload, 50+ languages, timestamps. Download TXT, SRT, VTT or PDF.',
    },
  },
  {
    path: '/flac-to-text',
    group: 'format',
    label: 'FLAC to text',
    title: 'FLAC to Text Converter: Free, No Login',
    description:
      'Convert FLAC audio to text for free. Lossless archive and studio recordings, 50+ languages, timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      title: 'FLAC to Text Converter: Free, No Upload',
      description:
        'Convert FLAC audio to text for free. Lossless archive and studio recordings, 50+ languages, timestamps, no login, no upload. Download TXT, SRT or PDF.',
    },
  },
  {
    path: '/ogg-to-text',
    group: 'format',
    label: 'OGG to text',
    title: 'OGG and Opus to Text: Free, No Login',
    description:
      'Convert OGG and Opus audio, including voice notes, to text for free. No login, 50+ languages, timestamps. Download TXT, SRT, VTT or PDF.',
    browser: {
      title: 'OGG and Opus to Text: Free, No Upload',
      description:
        'Convert OGG and Opus audio, including voice notes, to text for free. No login, no upload, 50+ languages, timestamps. Download TXT, SRT, VTT or PDF.',
    },
  },
  // ---------------------------------------------------------------- by use
  {
    path: '/whatsapp-voice-message-to-text',
    group: 'use-case',
    label: 'WhatsApp voice message to text',
    title: 'WhatsApp Voice Message to Text, Free',
    description:
      'Turn a WhatsApp voice message into text for free. Save the voice note, drop it in, read it in 50+ languages including Hindi. No login, no account.',
  },
  {
    path: '/whatsapp-voice-note-to-text',
    label: 'WhatsApp voice note to text',
    title: 'WhatsApp Voice Note to Text: Free, No Login',
    description:
      'Turn a WhatsApp voice note (OPUS) or any voice message into text. Works in Hindi, Hinglish, English and 50+ languages. Free, no login, no daily limit.',
    group: 'use-case',
    browser: {
      title: 'WhatsApp Voice Note to Text: Free, Private',
      description:
        'Turn a WhatsApp voice note (OPUS) or any voice message into text. Works in Hindi, Hinglish, English and 50+ languages. Free, no login, nothing is uploaded.',
    },
  },
  {
    path: '/meeting-recording-to-text',
    label: 'Meeting recording to text',
    title: 'Meeting Recording to Text: Zoom, Meet, Teams',
    description:
      'Turn a Zoom, Google Meet or Teams recording into text. No bot joins your call. Free, no login, no daily limit, 50+ languages. Download TXT, PDF or SRT.',
    group: 'use-case',
    browser: {
      description:
        'Turn a Zoom, Google Meet or Teams recording into text. No bot joins your call and nothing is uploaded. Free, no login, 50+ languages, TXT, PDF, SRT.',
    },
  },
  {
    path: '/interview-transcription',
    label: 'Interview transcription',
    title: 'Free Interview Transcription, No Login',
    description:
      'Transcribe research, journalism or job interviews for free. No login, a timestamp on every line, marks on unsure words, and editing before you download.',
    group: 'use-case',
    browser: {
      title: 'Free Interview Transcription, No Upload',
      description:
        'Transcribe research, journalism or job interviews without uploading the recording. Free, no login, timestamps on every line, confidence marks, editing.',
    },
  },
  {
    path: '/lecture-to-text',
    label: 'Lecture to text',
    title: 'Lecture to Text: Free Lecture Transcription',
    description:
      'Turn a recorded lecture or class into searchable notes. Free, no login, no daily limit, 50+ languages including Hindi. Export Markdown, PDF, TXT or SRT.',
    group: 'use-case',
  },
  {
    path: '/podcast-transcript-generator',
    group: 'use-case',
    label: 'Podcast transcript generator',
    title: 'Free Podcast Transcript Generator',
    description:
      'Generate a podcast transcript from an MP3 or WAV for free. Timestamps, 50+ languages, no login. Edit it, then download TXT, Markdown, SRT, VTT or PDF.',
  },
  {
    path: '/podcast-to-text',
    label: 'Podcast to text',
    title: 'Podcast to Text: Free Podcast Transcription',
    description:
      'Transcribe a podcast episode to text for show notes, blogs and captions. Free, no login, no limit on episodes. Word timing, editing, SRT, VTT and PDF.',
    group: 'use-case',
  },
  {
    path: '/private-transcription',
    label: 'Private transcription',
    title: 'Private Transcription, No Account Needed',
    description:
      'Transcribe confidential audio and video with no account. Your file is used only for your transcript and deleted when your session ends. Free, no login.',
    group: 'use-case',
    browser: {
      title: 'Private Transcription: Files Never Uploaded',
      description:
        'Transcribe confidential audio and video without uploading it. Speech recognition runs on your own device, so files never reach a server. Free, no login.',
    },
  },
  {
    path: '/call-recording-to-text',
    group: 'use-case',
    label: 'Call recording to text',
    title: 'Phone Call Recording to Text: Free, Private',
    description:
      'Turn a recorded phone call into text for free. Timestamped transcript in 50+ languages, no login, no daily limit. Edit it and download TXT, PDF or SRT.',
    browser: {
      description:
        'Turn a recorded phone call into text for free. Timestamped transcript in 50+ languages, no login, no upload. Edit it and download TXT, PDF or SRT.',
    },
  },
  {
    path: '/research-interview-transcription',
    group: 'use-case',
    label: 'Research interview transcription',
    title: 'Research Interview Transcription, Free',
    description:
      'Transcribe research interviews and focus groups for free. Timestamps, 50+ languages, no per-hour fee, no login. Edit and download TXT, Markdown or SRT.',
    browser: {
      description:
        'Transcribe research interviews on your own device, free. Timestamps, 50+ languages, no per-hour fee, no login. Edit and download TXT, Markdown or SRT.',
    },
  },
  // ---------------------------------------------------------------- subtitle files
  {
    path: '/vtt-subtitle-generator',
    group: 'subtitles',
    label: 'VTT subtitle generator',
    title: 'Free VTT (WebVTT) Subtitle Generator',
    description:
      'Generate a WebVTT (.vtt) subtitle file from any video or audio for free. Timed to the speech, 50+ languages, no login. Edit the lines, then download VTT.',
  },
  {
    path: '/youtube-subtitle-generator',
    group: 'subtitles',
    label: 'YouTube subtitle generator',
    title: 'YouTube Subtitle Generator: Free SRT File',
    description:
      'Make an SRT subtitle file for your own YouTube video, free and without logging in. Timed to the speech, 50+ languages. Upload it in YouTube Studio.',
  },
  {
    path: '/subtitle-generator-for-reels',
    label: 'Subtitles for Reels',
    title: 'Subtitle Generator for Reels, No Watermark',
    description:
      'Make captions for Instagram Reels, YouTube Shorts and other short videos. Free, no watermark, no login. Hindi, Hinglish and 50+ languages. SRT or VTT.',
    group: 'subtitles',
  },
  // ---------------------------------------------------------------- by language
  {
    path: '/hindi-audio-to-text',
    label: 'Hindi audio to text',
    title: 'Hindi Audio to Text: Free, No Login',
    description:
      'Convert Hindi audio or video to text for free. Get Devanagari or Hinglish (Roman) output with timestamps. No login, no daily limit. Export TXT, SRT, PDF.',
    group: 'language',
    preset: { language: 'hi', output_script: 'original' },
    footer: true,
    browser: {
      description:
        'Convert Hindi audio or video to text for free. Get Devanagari or Hinglish (Roman) output with timestamps. No login, no upload, no limit. Export TXT, SRT, PDF.',
    },
  },
  {
    path: '/hinglish-transcription',
    label: 'Hinglish transcription',
    title: 'Hinglish Transcription: Hindi in Roman Text',
    description:
      'Turn Hindi or Hindi-English speech into Hinglish text written in Roman letters. Free, no login, no daily limit. Timestamps, SRT and TXT downloads.',
    group: 'language',
    preset: { language: 'hi', output_script: 'hinglish' },
    footer: true,
    browser: {
      description:
        'Turn Hindi or Hindi-English speech into Hinglish text written in Roman letters. Free, no login, runs in your browser. Timestamps, SRT and TXT downloads.',
    },
  },
  {
    path: '/translate-audio-to-english',
    group: 'language',
    preset: { task: 'translate' },
    label: 'Translate speech to English',
    title: 'Translate Speech to English Text, Free',
    description:
      'Turn speech in another language into English text for free. Upload a video or audio file, get timestamped English text or subtitles. No login. SRT, VTT, TXT.',
  },
  {
    path: '/translate-hindi-audio-to-english',
    label: 'Translate Hindi to English',
    title: 'Translate Hindi Audio to English Text Free',
    description:
      'Translate Hindi, Marathi, Tamil or any of 50+ languages from audio or video into English text. Free, no login, no daily limit. Timestamped lines.',
    group: 'language',
    preset: { language: 'hi', task: 'translate' },
    browser: {
      description:
        'Translate Hindi, Marathi, Tamil or any of 50+ languages from audio or video into English text. Free, no login, files never leave your device. Timestamped.',
    },
  },
  {
    path: '/spanish-audio-to-text',
    group: 'language',
    preset: { language: 'es' },
    label: 'Spanish audio to text',
    title: 'Spanish Audio to Text: Free Transcriber',
    description:
      'Transcribe Spanish audio and video to text for free: Spain, Mexico and Latin America. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
  },
  {
    path: '/portuguese-audio-to-text',
    group: 'language',
    preset: { language: 'pt' },
    label: 'Portuguese audio to text',
    title: 'Portuguese Audio to Text: Free, No Login',
    description:
      'Transcribe Portuguese audio and video to text for free: Brazil and Portugal. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
  },
  {
    path: '/french-audio-to-text',
    group: 'language',
    preset: { language: 'fr' },
    label: 'French audio to text',
    title: 'French Audio to Text: Free Transcriber',
    description:
      'Transcribe French audio and video to text for free: France, Canada, Belgium and Africa. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
  },
  {
    path: '/german-audio-to-text',
    group: 'language',
    preset: { language: 'de' },
    label: 'German audio to text',
    title: 'German Audio to Text: Free Transcriber',
    description:
      'Transcribe German audio and video to text for free: Germany, Austria and Switzerland. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
  },
  {
    path: '/arabic-audio-to-text',
    group: 'language',
    preset: { language: 'ar' },
    label: 'Arabic audio to text',
    title: 'Arabic Audio to Text: Free, No Login',
    description:
      'Convert Arabic audio and video to text for free: Modern Standard Arabic and dialects. Timestamps, no login, no daily limit. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Arabic audio and video to text for free in your browser: nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/urdu-audio-to-text',
    group: 'language',
    preset: { language: 'ur' },
    label: 'Urdu audio to text',
    title: 'Urdu Audio to Text: Free, No Login',
    description:
      'Convert Urdu audio and video to text for free in Urdu script. Voice notes, news and speeches, with timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Urdu audio and video to text for free in Urdu script. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/bengali-audio-to-text',
    group: 'language',
    preset: { language: 'bn' },
    label: 'Bengali audio to text',
    title: 'Bengali Audio to Text (Bangla), Free',
    description:
      'Convert Bengali (Bangla) audio and video to text for free, with an honest look at accuracy. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Bengali (Bangla) audio and video to text for free in your browser, with honest accuracy figures. Nothing is uploaded, no login. TXT, SRT, VTT, PDF.',
    },
  },
  {
    path: '/indonesian-audio-to-text',
    group: 'language',
    preset: { language: 'id' },
    label: 'Indonesian audio to text',
    title: 'Indonesian Audio to Text: Free, No Login',
    description:
      'Convert Indonesian audio and video to text (audio ke teks) for free: lectures, rapat and voice notes. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Indonesian audio and video to text (audio ke teks) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/turkish-audio-to-text',
    group: 'language',
    preset: { language: 'tr' },
    label: 'Turkish audio to text',
    title: 'Turkish Audio to Text: Free, No Login',
    description:
      'Convert Turkish audio and video to text (ses yazıya çevirme) for free, with ç, ğ, ı, İ and ş. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Turkish audio and video to text (ses yazıya çevirme) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/japanese-audio-to-text',
    group: 'language',
    preset: { language: 'ja' },
    label: 'Japanese audio to text',
    title: 'Japanese Audio to Text: Free, No Login',
    description:
      'Convert Japanese audio and video to text (文字起こし) for free: kanji, kana and timestamps, no login. Download TXT, SRT, VTT or PDF subtitles and transcripts.',
    browser: {
      description:
        'Convert Japanese audio and video to text (文字起こし) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/italian-audio-to-text',
    group: 'language',
    preset: { language: 'it' },
    label: 'Italian audio to text',
    title: 'Italian Audio to Text: Free, No Login',
    description:
      'Convert Italian audio and video to text (da audio a testo) for free, with accents, apostrophes and timestamps. No login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Italian audio and video to text (da audio a testo) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/korean-audio-to-text',
    group: 'language',
    preset: { language: 'ko' },
    label: 'Korean audio to text',
    title: 'Korean Audio to Text: Free, No Login',
    description:
      'Convert Korean audio and video to text (음성 텍스트 변환) for free, in Hangul with timestamps and no login. Download TXT, SRT, VTT or PDF subtitles and transcripts.',
    browser: {
      description:
        'Convert Korean audio and video to text (음성 텍스트 변환) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/thai-audio-to-text',
    group: 'language',
    preset: { language: 'th' },
    label: 'Thai audio to text',
    title: 'Thai Audio to Text: Free, No Login',
    description:
      'Convert Thai audio and video to text (แปลงเสียงเป็นข้อความ) for free, with tone marks and timestamps, no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Thai audio and video to text (แปลงเสียงเป็นข้อความ) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/vietnamese-audio-to-text',
    group: 'language',
    preset: { language: 'vi' },
    label: 'Vietnamese audio to text',
    title: 'Vietnamese Audio to Text: Free, No Login',
    description:
      'Convert Vietnamese audio and video to text (chuyển giọng nói thành văn bản) for free, with every tone mark. No login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Vietnamese audio and video to text (chuyển giọng nói thành văn bản) for free. Nothing is uploaded, no login. Timestamps, and TXT, SRT, VTT or PDF files.',
    },
  },
  {
    path: '/catalan-audio-to-text',
    group: 'language',
    preset: { language: 'ca' },
    label: 'Catalan audio to text',
    title: 'Catalan Audio to Text: Free, No Login',
    description:
      'Convert Catalan audio and video to text (convertir àudio en text) for free, with accents, apostrophes and timestamps. No login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Catalan audio and video to text (convertir àudio en text) for free. Nothing is uploaded, no login. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/chinese-audio-to-text',
    group: 'language',
    preset: { language: 'zh' },
    label: 'Chinese audio to text',
    title: 'Chinese Audio to Text: Free, No Login',
    description:
      'Convert Chinese audio and video to text (音频转文字) for free: Mandarin speech as characters with timestamps, no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Chinese audio and video to text (音频转文字) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/czech-audio-to-text',
    group: 'language',
    preset: { language: 'cs' },
    label: 'Czech audio to text',
    title: 'Czech Audio to Text: Free, No Login',
    description:
      'Convert Czech audio and video to text (převod audia na text) for free, with háčky, čárky and timestamps, no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Czech audio and video to text (převod audia na text) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/danish-audio-to-text',
    group: 'language',
    preset: { language: 'da' },
    label: 'Danish audio to text',
    title: 'Danish Audio to Text: Free, No Login',
    description:
      'Convert Danish audio and video to text (lyd til tekst) for free, with æ, ø, å and timestamps, no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Danish audio and video to text (lyd til tekst) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/dutch-audio-to-text',
    group: 'language',
    preset: { language: 'nl' },
    label: 'Dutch audio to text',
    title: 'Dutch Audio to Text: Free, No Login',
    description:
      'Convert Dutch audio and video to text (audio naar tekst) for free, with ij, compound words and timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Dutch audio and video to text (audio naar tekst) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/finnish-audio-to-text',
    group: 'language',
    preset: { language: 'fi' },
    label: 'Finnish audio to text',
    title: 'Finnish Audio to Text: Free, No Login',
    description:
      'Convert Finnish audio and video to text (ääni tekstiksi) for free, with ä, ö and timestamps, no login. Download TXT, SRT, VTT or PDF transcripts and subtitles.',
    browser: {
      description:
        'Convert Finnish audio and video to text (ääni tekstiksi) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/greek-audio-to-text',
    group: 'language',
    preset: { language: 'el' },
    label: 'Greek audio to text',
    title: 'Greek Audio to Text: Free, No Login',
    description:
      'Convert Greek audio and video to text (μετατροπή ήχου σε κείμενο) for free, with accents and timestamps, no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Greek audio and video to text (μετατροπή ήχου σε κείμενο) for free. Nothing is uploaded, no login. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/gujarati-audio-to-text',
    group: 'language',
    preset: { language: 'gu' },
    label: 'Gujarati audio to text',
    title: 'Gujarati Audio to Text: Free, No Login',
    description:
      'Convert Gujarati audio and video to text (ઓડિયોને ટેક્સ્ટમાં ફેરવો) for free, with an honest look at accuracy. Timestamps, no login. TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Gujarati audio and video to text (ઓડિયોને ટેક્સ્ટમાં ફેરવો) for free, with honest accuracy figures. Nothing is uploaded, no login. TXT, SRT, VTT, PDF.',
    },
  },
  {
    path: '/hebrew-audio-to-text',
    group: 'language',
    preset: { language: 'he' },
    label: 'Hebrew audio to text',
    title: 'Hebrew Audio to Text: Free, No Login',
    description:
      'Convert Hebrew audio and video to text (המרת אודיו לטקסט) for free, with timestamps and no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Hebrew audio and video to text (המרת אודיו לטקסט) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/hungarian-audio-to-text',
    group: 'language',
    preset: { language: 'hu' },
    label: 'Hungarian audio to text',
    title: 'Hungarian Audio to Text: Free, No Login',
    description:
      'Convert Hungarian audio and video to text (hang szöveggé alakítása) for free, with ő, ű and timestamps, no login. Get TXT, SRT, VTT or PDF files.',
    browser: {
      description:
        'Convert Hungarian audio and video to text (hang szöveggé alakítása) for free. Nothing is uploaded, no login, no limit. Timestamps, TXT, SRT, VTT or PDF files.',
    },
  },
  {
    path: '/kannada-audio-to-text',
    group: 'language',
    preset: { language: 'kn' },
    label: 'Kannada audio to text',
    title: 'Kannada Audio to Text: Free, No Login',
    description:
      'Convert Kannada audio and video to text (ಆಡಿಯೋವನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ) for free, with timestamps and no login. Rough notes only; honest accuracy figures.',
    browser: {
      description:
        'Convert Kannada audio and video to text (ಆಡಿಯೋವನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ) for free. Nothing is uploaded, no login. Rough notes only; honest accuracy figures.',
    },
  },
  {
    path: '/malay-audio-to-text',
    group: 'language',
    preset: { language: 'ms' },
    label: 'Malay audio to text',
    title: 'Malay Audio to Text: Free, No Login',
    description:
      'Convert Malay audio and video to text (tukar audio kepada teks) for free, with timestamps and no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Malay audio and video to text (tukar audio kepada teks) for free. Nothing is uploaded, no login, no limit. Timestamps; TXT, SRT, VTT or PDF files.',
    },
  },
  {
    path: '/malayalam-audio-to-text',
    group: 'language',
    preset: { language: 'ml' },
    label: 'Malayalam audio to text',
    title: 'Malayalam Audio to Text: Free, No Login',
    description:
      'Convert Malayalam audio to text (ഓഡിയോ ടെക്സ്റ്റാക്കി മാറ്റുക) for free, no login. Accuracy is low, so expect a rough draft with timestamps. TXT, SRT, VTT, PDF.',
    browser: {
      description:
        'Convert Malayalam audio to text (ഓഡിയോ ടെക്സ്റ്റാക്കി മാറ്റുക) free. Nothing is uploaded, no login. Accuracy is low: rough draft only. TXT, SRT, VTT, PDF.',
    },
  },
  {
    path: '/marathi-audio-to-text',
    group: 'language',
    preset: { language: 'mr' },
    label: 'Marathi audio to text',
    title: 'Marathi Audio to Text: Free, No Login',
    description:
      'Convert Marathi audio and video to text (ऑडिओचे मजकुरात रूपांतर) for free, with honest accuracy figures and timestamps. No login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Marathi audio and video to text (ऑडिओचे मजकुरात रूपांतर) for free, with honest figures. Nothing is uploaded, no login, no limit. TXT, SRT, VTT, PDF.',
    },
  },
  {
    path: '/norwegian-audio-to-text',
    group: 'language',
    preset: { language: 'no' },
    label: 'Norwegian audio to text',
    title: 'Norwegian Audio to Text: Free, No Login',
    description:
      'Convert Norwegian audio and video to text (lyd til tekst) for free, with æ, ø and å and timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Norwegian audio and video to text (lyd til tekst) for free, with æ, ø and å. Nothing is uploaded, no login, no limit. TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/persian-audio-to-text',
    group: 'language',
    preset: { language: 'fa' },
    label: 'Persian audio to text',
    title: 'Persian Audio to Text: Free, No Login',
    description:
      'Convert Persian audio and video to text (تبدیل صدا به متن) for free, in Persian script with timestamps and no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Persian audio and video to text (تبدیل صدا به متن) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/polish-audio-to-text',
    group: 'language',
    preset: { language: 'pl' },
    label: 'Polish audio to text',
    title: 'Polish Audio to Text: Free, No Login',
    description:
      'Convert Polish audio and video to text (zamiana mowy na tekst) for free, with ą, ę, ł, ż and timestamps, no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Polish audio and video to text (zamiana mowy na tekst) for free. Nothing is uploaded, no login, no limit. Timestamps and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/punjabi-audio-to-text',
    group: 'language',
    preset: { language: 'pa' },
    label: 'Punjabi audio to text',
    title: 'Punjabi Audio to Text: Free, No Login',
    description:
      'Convert Punjabi audio and video to text (ਆਡੀਓ ਤੋਂ ਟੈਕਸਟ) in Gurmukhi with timestamps. Free, no login. Accuracy is low: a rough guide, not a final text.',
    browser: {
      description:
        'Convert Punjabi audio and video to text (ਆਡੀਓ ਤੋਂ ਟੈਕਸਟ). Nothing is uploaded, no login. Gurmukhi with timestamps. Accuracy is low: a rough guide only.',
    },
  },
  {
    path: '/romanian-audio-to-text',
    group: 'language',
    preset: { language: 'ro' },
    label: 'Romanian audio to text',
    title: 'Romanian Audio to Text: Free, No Login',
    description:
      'Convert Romanian audio and video to text (transcriere audio în text) for free, with ă, â, î, ș and ț. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Romanian audio and video to text (transcriere audio în text) for free. Nothing is uploaded, no login. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/russian-audio-to-text',
    group: 'language',
    preset: { language: 'ru' },
    label: 'Russian audio to text',
    title: 'Russian Audio to Text: Free, No Login',
    description:
      'Convert Russian audio and video to text (аудио в текст) for free, with timestamps and no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Russian audio and video to text (аудио в текст) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/swedish-audio-to-text',
    group: 'language',
    preset: { language: 'sv' },
    label: 'Swedish audio to text',
    title: 'Swedish Audio to Text: Free, No Login',
    description:
      'Convert Swedish audio and video to text (ljud till text) for free, with å, ä and ö. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Swedish audio and video to text (ljud till text) for free, with å, ä and ö. Nothing is uploaded, no login, no limit. TXT, SRT, VTT or PDF downloads.',
    },
  },
  {
    path: '/tagalog-audio-to-text',
    group: 'language',
    preset: { language: 'tl' },
    label: 'Tagalog audio to text',
    title: 'Tagalog Audio to Text: Free, No Login',
    description:
      'Convert Tagalog audio and video to text (gawing teksto ang audio) for free, with timestamps and no login. Download TXT, SRT, VTT or PDF transcripts.',
    browser: {
      description:
        'Convert Tagalog audio and video to text (gawing teksto ang audio) for free. Nothing is uploaded, no login, no limit. Timestamps, TXT, SRT, VTT, PDF downloads.',
    },
  },
  {
    path: '/tamil-audio-to-text',
    group: 'language',
    preset: { language: 'ta' },
    label: 'Tamil audio to text',
    title: 'Tamil Audio to Text: Free, No Login',
    description:
      'Convert Tamil audio and video to text (ஆடியோவை உரையாக மாற்றுதல்) for free, with honest accuracy figures and timestamps, no login. TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Tamil audio and video to text (ஆடியோவை உரையாக மாற்றுதல்) for free, with honest accuracy figures. Nothing is uploaded, no login. TXT, SRT, VTT or PDF.',
    },
  },
  {
    path: '/telugu-audio-to-text',
    group: 'language',
    preset: { language: 'te' },
    label: 'Telugu audio to text',
    title: 'Telugu Audio to Text: Free, No Login',
    description:
      'Convert Telugu audio and video to text (ఆడియో నుండి టెక్స్ట్) for free, with timestamps and no login. Most words were wrong in our test: a rough draft only.',
    browser: {
      description:
        'Convert Telugu audio and video to text (ఆడియో నుండి టెక్స్ట్) for free. Nothing is uploaded, no login. Most words were wrong in our test: a rough draft only.',
    },
  },
  {
    path: '/ukrainian-audio-to-text',
    group: 'language',
    preset: { language: 'uk' },
    label: 'Ukrainian audio to text',
    title: 'Ukrainian Audio to Text: Free, No Login',
    description:
      'Convert Ukrainian audio and video to text (аудіо в текст) for free, with і, ї, є and ґ in place. Timestamps, no login. Download TXT, SRT, VTT or PDF.',
    browser: {
      description:
        'Convert Ukrainian audio and video to text (аудіо в текст) for free. Nothing is uploaded, no login, no limit. Timestamps, and TXT, SRT, VTT or PDF downloads.',
    },
  },
  // ---------------------------------------------------------------- alternatives
  {
    path: '/turboscribe-alternative',
    label: 'TurboScribe alternative',
    title: 'Free TurboScribe Alternative, No Daily Cap',
    description:
      'A free TurboScribe alternative with no sign-up and no 3-a-day cap. An honest comparison of limits, privacy, speed and accuracy, checked in October 2026.',
    group: 'compare',
    browser: {
      description:
        'A free TurboScribe alternative with no sign-up, no 3-a-day cap and no upload. An honest, dated comparison of limits, privacy, speed and accuracy.',
    },
  },
  {
    path: '/otter-ai-alternative',
    label: 'Otter.ai alternative',
    title: 'Free Otter.ai Alternative for Recordings',
    description:
      "Need to transcribe a recording without Otter's monthly minutes or import limits? A free alternative with no account and no daily cap, compared fairly.",
    group: 'compare',
    browser: {
      description:
        "Need to transcribe a recording without Otter's monthly minutes or import limits? A free alternative with no account and no upload, compared fairly.",
    },
  },
  {
    path: '/notta-alternative',
    group: 'compare',
    label: 'Notta alternative',
    title: 'Free Notta Alternative, No Monthly Minutes',
    description:
      "Notta's free plan stops at 3 minutes per recording. A free alternative with no account and no monthly minutes, compared fairly with Notta's own pages.",
    browser: {
      title: 'Free Notta Alternative: No 3-Minute Cap',
      description:
        "Notta's free plan stops at 3 minutes per recording. A free alternative with no account, no upload and no cap, compared fairly with Notta's own pages.",
    },
  },
];

/** The pages in one edition's words: the in-browser edition takes each `browser` title and description. */
export function editionPages(list: readonly ToolPageLink[], inBrowser: boolean): readonly ToolPageLink[] {
  return list.map((t) =>
    inBrowser && t.browser ? { ...t, title: t.browser.title ?? t.title, description: t.browser.description ?? t.description } : t,
  );
}

/** The pages of this build (the static website is the in-browser edition; `ng serve`, self-hosted and tests the server one). */
export const TOOL_PAGES: readonly ToolPageLink[] = editionPages(TOOL_PAGE_ENTRIES, environment.transport === 'browser');

/** The route path (no leading slash) of a tool page. */
export const toolRoutePath = (t: ToolPageLink) => t.path.replace(/^\//, '');

/** The six main pages (group 'core'). */
export const CORE_TOOLS: readonly ToolPageLink[] = TOOL_PAGES.filter((t) => t.group === 'core');

/** The pages the footer "Free tools" row links to (`footer: true`); the others are reached through "All free tools". */
export const FOOTER_TOOLS: readonly ToolPageLink[] = TOOL_PAGES.filter((t) => t.footer);

/** Headings of the groups on the "All free tools" page and in the "More free tools" lists, in the order they are shown. */
export const TOOL_GROUPS: readonly { id: ToolGroup; title: string; intro: string }[] = [
  { id: 'core', title: _t('Video and audio to text'), intro: _t('The main tools: turn any video or audio file into a timestamped transcript.') },
  { id: 'format', title: _t('By file type'), intro: _t('Pages for the file you already have: WAV, M4A, FLAC, OGG, WebM, MOV, AVI and MKV.') },
  { id: 'use-case', title: _t('By use'), intro: _t('Voice notes, meetings, lectures, podcasts and interviews.') },
  { id: 'subtitles', title: _t('Subtitle files'), intro: _t('Make a subtitle file (SRT or VTT) from your video.') },
  { id: 'language', title: _t('By language'), intro: _t('Transcribe or translate speech in the language you need.') },
  { id: 'compare', title: _t('Alternatives'), intro: _t('Honest, dated comparisons with other transcription services.') },
];
