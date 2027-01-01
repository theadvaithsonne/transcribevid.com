import { convertSubtitles } from './convert-subtitles';

describe('convertSubtitles', () => {
  const srt = '1\n00:00:01,250 --> 00:00:03,000\nHello\nworld';
  const vtt = 'WEBVTT\n\nfirst\n00:01.250 --> 00:03.000 line:90%\nHello\nworld';

  it('converts SRT with a BOM and CRLF while keeping caption lines', () => {
    expect(convertSubtitles('\uFEFF' + srt.replaceAll('\n', '\r\n'), 'vtt', 500).text)
      .toBe('WEBVTT\n\n00:00:01.750 --> 00:00:03.500\nHello\nworld\n');
  });

  it('renumbers SRT and reports WebVTT settings that cannot be represented', () => {
    expect(convertSubtitles(vtt, 'srt', 0)).toEqual({ text: srt + '\n', count: 1, skipped: 0, omittedMetadata: true });
  });

  it('drops cues wholly before zero and clips cues that cross the start', () => {
    const earlier = '1\n00:00:00,100 --> 00:00:01,000\nEarlier\n\n';
    const result = convertSubtitles(earlier + srt, 'srt', -1500);
    expect(result.skipped).toBe(1);
    expect(result.text).toContain('00:00:00,000 --> 00:00:01,500');
  });

  it('extracts caption lines and rejects invalid timings', () => {
    expect(convertSubtitles(vtt, 'txt', 0).text).toBe('Hello\nworld\n');
    expect(() => convertSubtitles(srt.replace('03,000', '01,000'), 'srt', 0)).toThrow('end after');
    expect(() => convertSubtitles(srt, 'vtt', -4000)).toThrow('every cue');
  });
});
