/**
 * Downloads and Copy with the visitor's "tidy text" choices (engine/export/tidy.ts). Made in the browser from the
 * transcript on screen, in both editions: the server has no such option, and the stored transcript is never changed.
 *
 * What each format gets:
 *  - text with times, plain text, Markdown, JSON, PDF, Word: the filler sounds removed and, when asked, the short lines
 *    joined into paragraphs (one `[mm:ss]` line per paragraph in the text with times). JSON lists the tidy lines, with
 *    their statistics worked out again.
 *  - SRT and VTT: only the filler sounds are removed (their words keep their timing), and a cue that becomes empty is
 *    dropped. Cues are never merged into paragraphs: a subtitle is a short line on a screen.
 *  - PDF: written directly when the standard PDF fonts can draw the text, else the print dialog opens with the tidy text.
 */
import { DOCX_MIME, writeDocx } from '../../engine/export/docx';
import { exportFilename, render } from '../../engine/export/formats';
import { PDF_MIME, writePdf } from '../../engine/export/pdf';
import { tidyJob } from '../../engine/export/tidy';
import { ExportFormat, Job } from '../models';
import { SITE_BRAND } from '../operator';
import type { ExportFile } from './transport';

export interface TidyChoice {
  fillers: boolean;
  paragraphs: boolean;
}

/** The job as it is downloaded: its tidy copy (subtitles keep their lines, only the sounds go). */
export function tidyForFormat(job: Job, format: ExportFormat, choice: TidyChoice): Job {
  const cues = format === 'srt' || format === 'vtt';
  return tidyJob(job, { fillers: choice.fillers, paragraphs: choice.paragraphs && !cues });
}

/** The tidy text with times, as Copy text puts it on the clipboard. */
export function tidyText(job: Job, choice: TidyChoice): string {
  return render(tidyForFormat(job, 'txt', choice), 'txt').body;
}

/**
 * The file, or the tidy job to print when a PDF cannot be written directly (letters the standard fonts cannot draw).
 * `maxChars` is the subtitle line length of the Export menu (20 to 80).
 */
export function tidyFile(job: Job, format: ExportFormat, choice: TidyChoice, maxChars: number): ExportFile | { print: Job } {
  const tidied = tidyForFormat(job, format, choice);
  if (format === 'docx') {
    return { blob: new Blob([writeDocx(tidied, { creator: SITE_BRAND.name })], { type: DOCX_MIME }), filename: `${job.title}.docx` };
  }
  if (format === 'pdf') {
    const pdf = writePdf(tidied, { creator: SITE_BRAND.name, footer: `${SITE_BRAND.name} - ${SITE_BRAND.domain}` });
    if (!pdf) return { print: tidied };
    return { blob: new Blob([pdf], { type: PDF_MIME }), filename: exportFilename(job.title, 'pdf') };
  }
  const r = render(tidied, format, { maxChars: Math.min(80, Math.max(20, Math.round(maxChars))), maxLines: 2 });
  return { blob: new Blob([r.body], { type: r.mime }), filename: exportFilename(job.title, format) };
}
