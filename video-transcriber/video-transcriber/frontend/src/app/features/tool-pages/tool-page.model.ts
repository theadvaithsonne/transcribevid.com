/**
 * The text of one keyword landing page. Plain strings only: the same text is shown on the page and put in the FAQ / HowTo data.
 *
 * Two editions read the same text: the server (public website or local install) and the in-browser edition (the file never
 * leaves the device: no upload, no size limit, no queue of other visitors). Where a sentence is only true for the server, the
 * item carries a `browser` variant that replaces those fields in the in-browser edition (SiteService.inBrowser()).
 */
export interface ToolStep {
  title: string;
  text: string;
  /** the in-browser edition's wording, where the server's is not true there */
  browser?: { title?: string; text: string };
}

export interface ToolTip {
  title: string;
  text: string;
  /** the in-browser edition's wording, where the server's is not true there */
  browser?: { title?: string; text: string };
}

export interface ToolFaq {
  question: string;
  /** may contain {limits}, replaced with the announced size / length limits */
  answer: string;
  /** the in-browser edition's question and answer, where the server's are not true there (no placeholders: there are no limits) */
  browser?: { question?: string; answer: string };
}

/**
 * An extra, page-specific section (an H2 with paragraphs and/or a short list), shown right after "why". This is where a
 * page says what only it can say: how to save a WhatsApp voice note, what an iPhone .mov is, which accents a language
 * page handles. Where a sentence is only true for one edition, `browser` replaces the paragraphs / list in the in-browser edition.
 */
export interface ToolSection {
  title: string;
  paragraphs?: string[];
  /** a short list: bold lead-in, then the text */
  bullets?: ToolTip[];
  /** the in-browser edition's paragraphs / list, where the server's are not true there */
  browser?: { paragraphs?: string[]; bullets?: ToolTip[] };
}

/** A contextual link to another page of this site, with the sentence that says why it helps (shown under "Related reading"). */
export interface ToolLink {
  /** the link text: descriptive, never "click here" */
  label: string;
  /** an address of this site: a tool page, a guide, or another page */
  path: string;
  /** one sentence after the link, saying what the reader finds there */
  note: string;
}

export interface ToolDownload {
  /** format name, e.g. "SRT" */
  name: string;
  /** what it is good for */
  use: string;
}

/** A public page a comparison names as its source. */
export interface ToolSource {
  label: string;
  url: string;
}

/** One row of a comparison table: a topic, what TranscribeVid does and what the other product's public pages say. */
export interface ToolComparisonRow {
  topic: string;
  /** TranscribeVid, true for the server editions */
  us: string;
  /** TranscribeVid in the in-browser edition, where `us` is only true for the server */
  browserUs?: string;
  them: string;
}

/** A dated, sourced comparison with another product (the "... alternative" pages). No logos, no ratings, no claims without a source. */
export interface ToolComparison {
  title: string;
  intro: string;
  /** the other product's name (the column heading) */
  them: string;
  /** when the other product's facts were checked, as shown ("27 October 2026") */
  checked: string;
  rows: ToolComparisonRow[];
  /** where the other product's facts come from */
  sources: ToolSource[];
}

/** What the drop box in the hero accepts: a video page takes video and audio (like the main uploader), an audio page takes audio only. */
export type DropKind = 'video' | 'audio';

export interface ToolPageContent {
  /** short name of the page, used for the breadcrumb when the route gives no label */
  eyebrow: string;
  /** the one H1 of the page (unique per page) */
  h1: string;
  /** the in-browser edition's H1, when `h1` is only true for the server (or the other way round) */
  browserH1?: string;
  /** unique intro, one or two sentences */
  lead: string;
  /** the in-browser edition's intro, when `lead` is only true for the server */
  browserLead?: string;
  /** which files the hero drop box accepts */
  dropKind: DropKind;
  /** what the drop box asks for: "Drop your {dropNoun} here, or choose a file" (e.g. "MP3", "video", "voice recording") */
  dropNoun: string;
  /** recording is part of this page's job: a quiet "Record with your microphone" link (to the home page) under the drop box */
  record?: boolean;
  whyTitle: string;
  /** paragraphs: why / when to use it */
  why: string[];
  /** the in-browser edition's paragraphs, when one of `why` is only true for the server */
  browserWhy?: string[];
  /** page-specific sections shown after "why" (optional, up to four) */
  sections?: ToolSection[];
  /** A practical example authored for this locale, independent of the shared section structure. */
  workedExample?: { title: string; text: string };

  howTitle: string;
  /** one sentence for the HowTo data */
  howToDescription: string;
  /** exactly four steps */
  steps: ToolStep[];
  formatsTitle: string;
  formatsIntro: string;
  uploadTitle: string;
  /** file types that can be uploaded, e.g. "MP4" */
  accepts: string[];
  downloads: ToolDownload[];
  /** a short worked example shown as a code block (the SRT page) */
  example?: string;
  exampleLabel?: string;
  tipsTitle: string;
  tips: ToolTip[];
  /** four or five questions that are specific to this page */
  faqs: ToolFaq[];
  /** "Related reading": two to four contextual links to guides and sibling tool pages */
  links?: ToolLink[];
  /** a dated comparison with another product (the "... alternative" pages only) */
  comparison?: ToolComparison;
  /** the "Related tools" links at the end: paths of other tool pages, most useful first (absent: the page's neighbours) */
  related?: string[];
}
