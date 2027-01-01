export type SubtitleOutput = 'srt' | 'vtt' | 'txt';

const CLOCK = /^(?:(\d{2,}):)?([0-5]\d):([0-5]\d)[.,](\d{3})$/;

function milliseconds(value: string): number {
  const match = CLOCK.exec(value);
  if (!match) throw new Error(`Invalid timestamp: ${value}`);
  const time = ((Number(match[1] ?? 0) * 60 + Number(match[2])) * 60 + Number(match[3])) * 1000 + Number(match[4]);
  if (!Number.isSafeInteger(time)) throw new Error('A timestamp is too large.');
  return time;
}

function timestamp(ms: number, format: SubtitleOutput): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)}${format === 'srt' ? ',' : '.'}${String(ms % 1000).padStart(3, '0')}`;
}

/** Convert basic timed captions. Keep cue text unchanged, and report omitted WebVTT metadata. */
export function convertSubtitles(source: string, format: SubtitleOutput, offsetMs: number) {
  if (!Number.isSafeInteger(offsetMs)) throw new Error('Enter a valid offset in seconds.');
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
  if (!text) throw new Error('Add an SRT or WebVTT file or paste captions first.');
  const blocks = text.split(/\n[\t ]*\n+/);
  const webvtt = /^WEBVTT(?:[ \t][^\n]*)?(?:\n|$)/.test(blocks[0]);
  let omittedMetadata = false;
  if (webvtt) {
    const header = blocks.shift()!;
    if (header.includes('-->')) throw new Error('Leave a blank line after the WEBVTT header.');
    omittedMetadata = header !== 'WEBVTT';
  }
  let skipped = 0;
  let count = 0;
  const output: string[] = [];
  for (const block of blocks) {
    if (webvtt && /^(?:NOTE(?:\s|$)|STYLE\s*\n|REGION\s*\n)/.test(block)) {
      omittedMetadata = true;
      continue;
    }
    count++;
    const lines = block.split('\n');
    const identifier = lines[0].includes('-->') ? undefined : lines.shift();
    const timing = /^(\S+)\s+-->\s+(\S+)(?:\s+(.+))?$/.exec((lines.shift() ?? '').trim());
    if (!timing || !lines.length || !lines.some((line) => line.trim())) {
      throw new Error(`Cue ${count} needs a timing line and caption text.`);
    }
    const start = milliseconds(timing[1]);
    const end = milliseconds(timing[2]);
    if (end <= start) throw new Error(`Cue ${count} must end after it starts.`);
    const shiftedStart = start + offsetMs;
    const shiftedEnd = end + offsetMs;
    if (!Number.isSafeInteger(shiftedStart) || !Number.isSafeInteger(shiftedEnd)) throw new Error('A shifted timestamp is too large.');
    if (shiftedEnd <= 0) {
      skipped++;
      continue;
    }
    const words = lines.join('\n');
    if (format === 'txt') {
      output.push(words);
      continue;
    }
    const label = format === 'srt' ? `${output.length + 1}\n` : '';
    const settings = format === 'vtt' && webvtt && timing[3] ? ` ${timing[3]}` : '';
    omittedMetadata ||= Boolean(identifier && webvtt) || Boolean(timing[3] && !settings);
    output.push(`${label}${timestamp(Math.max(0, shiftedStart), format)} --> ${timestamp(shiftedEnd, format)}${settings}\n${words}`);
  }
  if (!count) throw new Error('The file contains no caption cues.');
  if (!output.length) throw new Error('The offset moves every cue before the start of the video.');
  return {
    text: (format === 'vtt' ? 'WEBVTT\n\n' : '') + output.join('\n\n') + '\n',
    count: output.length,
    skipped,
    omittedMetadata,
  };
}
