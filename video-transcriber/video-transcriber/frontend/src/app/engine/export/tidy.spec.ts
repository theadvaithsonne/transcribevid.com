import type { Stats } from '../../core/models';
import type { CueWord } from './cues';
import { toMarkdown, toPlain, toSrt, toTxt, toVtt } from './formats';
import {
  FILLER_LANGUAGES,
  PARAGRAPH_SENTENCES,
  hasFillerList,
  isParagraphSegment,
  primaryLanguage,
  removeFillers,
  tidy,
  tidyJob,
  tidyLanguage,
} from './tidy';

const en = (text: string) => removeFillers(text, 'en');

interface Seg {
  id: number;
  start: number;
  end: number;
  text: string;
  words?: CueWord[] | null;
  confidence?: number | null;
  edited?: boolean;
}
const seg = (id: number, start: number, end: number, text: string, extra: Partial<Seg> = {}): Seg => ({ id, start, end, text, words: null, confidence: 0.9, ...extra });
const wordsOf = (text: string): CueWord[] => text.split(' ').map((w, i) => ({ word: ` ${w}`, start: i, end: i + 1 }));

describe('tidy text: filler sounds', () => {
  describe('English', () => {
    it.each([
      ['Um, so I think we should go.', 'So I think we should go.'],
      ['Uh, the weather is nice.', 'The weather is nice.'],
      ['I think, um, we should go.', 'I think, we should go.'],
      ['I think um we should go.', 'I think we should go.'],
      ['I think um, we should go.', 'I think, we should go.'],
      ['We should, uh, go home.', 'We should, go home.'],
      ['It was, um.', 'It was.'],
      ['It was um.', 'It was.'],
      ['Is it, erm, ready?', 'Is it, ready?'],
      ['It is, er, fine.', 'It is, fine.'],
      ['Well, um, uh, you know.', 'Well, you know.'],
      ['Okay, um, uh, so.', 'Okay, so.'],
      ['I was going to, um, uh.', 'I was going to.'],
      ['We went, um, and then, uh, left.', 'We went, and then, left.'],
      ['Ummm, well then.', 'Well then.'],
      ['Uhhh, I am not sure.', 'I am not sure.'],
      ['He said — um — hello.', 'He said — hello.'],
      ['Um... I do not know.', 'I do not know.'],
      ['Um, i think so.', 'I think so.'],
    ])('%s', (input, expected) => {
      expect(en(input)).toBe(expected);
    });

    it('does not capitalise a line that continues a sentence from the line before (a lower-case sound)', () => {
      expect(en('uh, the weather is nice.')).toBe('the weather is nice.');
    });

    it('capitalises the first word after a sound that follows a sentence end inside the line', () => {
      expect(en('Right. Um, so we begin.')).toBe('Right. So we begin.');
      expect(en('Right. um so we begin.')).toBe('Right. So we begin.');
    });

    it('drops a sentence that is only a sound in the middle of a line', () => {
      expect(en('Right. Um. So we begin.')).toBe('Right. So we begin.');
      expect(en('I see. Hmm. Okay.')).toBe('I see. Okay.');
    });

    it('removes "hmm" at the start of a real sentence', () => {
      expect(en('Hmm, that is interesting.')).toBe('That is interesting.');
      expect(en('Hmm that is interesting.')).toBe('That is interesting.');
    });

    it('keeps "Hmm." when it is the whole line (an answer)', () => {
      for (const line of ['Hmm.', 'Hmm?', 'hmm', 'Hmmm...', 'Hmm, hmm.', '"Hmm."']) expect(en(line)).toBe(line);
    });

    it('removes a line made only of other sounds', () => {
      expect(en('Um.')).toBe('');
      expect(en('Uh, um...')).toBe('');
      expect(en('Erm?')).toBe('');
    });

    it('does not touch words that only contain a sound', () => {
      for (const line of [
        'Take an umbrella.',
        'The Ummah is large.',
        'It was a terrible error.',
        'Her head is ahead.',
        'Some summer hummus and a number.',
        'Permit the herd to hum.',
        'They hammer the umpire.',
      ]) {
        expect(en(line)).toBe(line);
      }
    });

    it('keeps answers written with a hyphen or as two sounds', () => {
      for (const line of ['Uh-huh.', 'Mm-hmm.', 'Mm-hm, yes.', 'Uh-oh.', 'Uh huh, I agree.', 'Uh oh.', 'Um hum.', 'Mm hmm.', 'Um hmm.']) {
        expect(en(line)).toBe(line);
      }
    });

    it('keeps an acronym or a name that looks like a sound', () => {
      for (const line of ['The ER is full.', 'ER staff arrived.', 'UM is a university.', 'Er is a chemical element.']) {
        expect(en(line)).toBe(line);
      }
      expect(en('Er, I forgot.')).toBe('I forgot.');
      expect(en('Er... I forgot.')).toBe('I forgot.');
    });

    it('keeps contractions and quotes around a sound correct', () => {
      expect(en("The poem o'er the hill.")).toBe("The poem o'er the hill.");
      expect(en('"Um, I think so," she said.')).toBe('"I think so," she said.');
      expect(en("'Uh, maybe,' he said.")).toBe("'Maybe,' he said.");
    });

    it('leaves no doubled space, no space before a comma and no orphan comma', () => {
      for (const line of ['So, um, uh, I mean, er, yes.', 'Um, uh, so um we go um.', 'It was, um, great, uh.', 'Well, hmm, maybe, hmm, not.']) {
        const out = en(line);
        expect(out).not.toMatch(/ {2}/);
        expect(out).not.toMatch(/ [,.;]/);
        expect(out).not.toMatch(/,\s*,/);
        expect(out).not.toMatch(/\b(?:um|uh|er|hmm)\b/i);
        expect(out).toBe(out.trim());
      }
    });

    it('returns a line without sounds unchanged, even an odd one', () => {
      for (const line of ['', '   ', '♪', '...', 'Hello there.']) expect(en(line)).toBe(line);
    });

    it('does not capitalise a word that is not plain lower case', () => {
      expect(en('Um, iPhone prices fell.')).toBe('iPhone prices fell.');
      expect(en('Um, 5 people came.')).toBe('5 people came.');
    });
  });

  describe('other languages with a list', () => {
    it.each([
      ['de', 'Äh, also ich denke, ähm, wir gehen.', 'Also ich denke, wir gehen.'],
      ['de', 'Das ist, öhm, schwierig.', 'Das ist, schwierig.'],
      ['de', 'Hm, ja, das stimmt.', 'Ja, das stimmt.'],
      ['de', 'Er hat ihn um fünf Uhr gesehen.', 'Er hat ihn um fünf Uhr gesehen.'],
      ['de', 'Ähnlich wie gestern, ehrlich gesagt.', 'Ähnlich wie gestern, ehrlich gesagt.'],
      ['de', 'Hm.', 'Hm.'],
      ['fr', 'Euh, je pense que, euh, oui.', 'Je pense que, oui.'],
      ['fr', 'Hum ! Oui, bien sûr.', 'Oui, bien sûr.'],
      ['fr', 'Il a eu raison, heureusement.', 'Il a eu raison, heureusement.'],
      ['fr', 'Hum ?', 'Hum ?'],
      ['es', 'Eh, no sé qué decir.', 'No sé qué decir.'],
      ['es', 'Pues, em, no lo sé.', 'Pues, no lo sé.'],
      ['es', '¡Eh, tú, ven aquí!', '¡Eh, tú, ven aquí!'],
      ['es', '¿Eh?', '¿Eh?'],
      ['es', 'Hemos comido en el hotel.', 'Hemos comido en el hotel.'],
      ['pt', 'Hum, deixa eu ver.', 'Deixa eu ver.'],
      ['pt', 'Ãh, não sei.', 'Não sei.'],
      ['pt', 'Hum?', 'Hum?'],
      ['pt', 'Um humano feliz.', 'Um humano feliz.'],
      ['it', 'Ehm, allora vediamo.', 'Allora vediamo.'],
      ['it', 'Ehh, non so, uhm, forse.', 'Non so, forse.'],
      ['it', 'Eh, certo, ehi tu!', 'Eh, certo, ehi tu!'],
    ])('%s: %s', (language, input, expected) => {
      expect(removeFillers(input, language)).toBe(expected);
    });

    it('uses the primary subtag and any case of the language code', () => {
      expect(removeFillers('Hum, deixa eu ver.', 'pt-BR')).toBe('Deixa eu ver.');
      expect(removeFillers('Um, so I think.', 'EN')).toBe('So I think.');
      expect(primaryLanguage(' en_GB ')).toBe('en');
    });

    it('lists exactly the languages it documents', () => {
      expect([...FILLER_LANGUAGES].sort()).toEqual(['de', 'en', 'es', 'fr', 'it', 'pt']);
      expect(hasFillerList('en')).toBe(true);
      expect(hasFillerList('pt-BR')).toBe(true);
      expect(hasFillerList('hi')).toBe(false);
      expect(hasFillerList(null)).toBe(false);
    });
  });

  describe('a language with no list is never changed', () => {
    it.each([
      ['hi', 'उम्म, मुझे लगता है कि हमें जाना चाहिए।'],
      ['zh', '嗯，我觉得我们应该走了。'],
      ['ja', 'えーと、そうですね、行きましょう。'],
      ['th', 'เอ่อ ผมคิดว่าเราควรไปได้แล้ว'],
      ['ar', 'امم، أعتقد أننا يجب أن نذهب.'],
      ['ru', 'Э-э, ну, я думаю, нам пора.'],
      ['ko', '음, 제 생각엔 가야 할 것 같아요.'],
      ['tr', 'Şey, bence gitmeliyiz.'],
      ['hi', 'Um, uh, hello'],
      ['', 'Um, uh, hello'],
    ])('%s: %s', (language, input) => {
      expect(removeFillers(input, language)).toBe(input);
      expect(tidy([seg(1, 0, 1, input)], { fillers: true, paragraphs: false, language }).segments[0].text).toBe(input);
    });

    it('also leaves an unknown language (null) alone', () => {
      expect(removeFillers('Um, hello', null)).toBe('Um, hello');
    });
  });

  describe('lines', () => {
    it('drops a line that becomes empty, with its time, and keeps the others the very same objects', () => {
      const a = seg(1, 0, 2, 'Hello there.');
      const b = seg(2, 2.2, 3, 'Um.');
      const c = seg(3, 3.2, 5, 'Good morning.');
      const out = tidy([a, b, c], { fillers: true, paragraphs: false, language: 'en' }).segments;
      expect(out).toHaveLength(2);
      expect(out[0]).toBe(a);
      expect(out[1]).toBe(c);
    });

    it('keeps "Hmm." as a line of its own', () => {
      const out = tidy([seg(1, 0, 1, 'Do you agree?'), seg(2, 1, 2, 'Hmm.'), seg(3, 2, 3, 'Okay.')], { fillers: true, paragraphs: false, language: 'en' }).segments;
      expect(out.map((s) => s.text)).toEqual(['Do you agree?', 'Hmm.', 'Okay.']);
    });

    it('keeps id, times, confidence and the edited mark of a cleaned line, and does not change the stored line', () => {
      const original = seg(7, 4, 6, 'Um, so we start.', { confidence: 0.4, edited: true });
      const frozen = JSON.stringify(original);
      const out = tidy([original], { fillers: true, paragraphs: false, language: 'en' }).segments[0];
      expect(out).toMatchObject({ id: 7, start: 4, end: 6, text: 'So we start.', confidence: 0.4, edited: true });
      expect(out).not.toBe(original);
      expect(JSON.stringify(original)).toBe(frozen);
    });

    it('keeps the timing of the words that are left, and the words add up to the text', () => {
      const words = wordsOf('Um, so I think, uh, it works.');
      const line = seg(1, 0, 8, 'Um, so I think, uh, it works.', { words });
      const out = tidy([line], { fillers: true, paragraphs: false, language: 'en' }).segments[0];
      expect(out.text).toBe('So I think, it works.');
      const joined = (out.words ?? []).map((w) => w.word).join('');
      expect(joined.trim()).toBe(out.text);
      expect((out.words ?? []).map((w) => (w as CueWord).start)).toEqual([1, 2, 3, 5, 6]);
    });

    it.each([
      'Um, so I think we should go.',
      'I think, um, we should go.',
      'I think um we should go.',
      'It was, um.',
      'Well, um, uh, you know.',
      'I was going to, um, uh.',
      'Uh, the weather is nice.',
      'Right. Um, so we begin.',
      'Right. Um. So we begin.',
      'Well, that is a good question. Hmm, the short answer is that it varies.',
      'He said — um — hello.',
      'Um... I do not know.',
      'Hmm, that is interesting.',
      'Ummm, well then, uh, yes, er, fine.',
    ])('the words still add up to the text after cleaning: %s', (text) => {
      const out = tidy([seg(1, 0, 5, text, { words: wordsOf(text) })], { fillers: true, paragraphs: false, language: 'en' }).segments[0];
      expect(out.words).not.toBeNull();
      expect((out.words ?? []).map((w) => w.word).join('').trim()).toBe(out.text);
      expect((out.words ?? []).map((w) => w.word).join('')).not.toMatch(/\S {2}\S/);
    });

    it('gives a cleaned line no words when they do not add up to its text', () => {
      const line = seg(1, 0, 2, 'Um, so we start.', { words: [{ word: ' Something else', start: 0, end: 1 }] });
      expect(tidy([line], { fillers: true, paragraphs: false, language: 'en' }).segments[0].words).toBeNull();
    });

    it('remembers cleaned lines in a cache the caller owns', () => {
      const cache = new WeakMap<object, object | null>();
      const lines = [seg(1, 0, 1, 'Um, hello.'), seg(2, 1, 2, 'Fine.'), seg(3, 2, 3, 'Uh.')];
      const first = tidy(lines, { fillers: true, paragraphs: false, language: 'en', cache });
      const second = tidy(lines, { fillers: true, paragraphs: false, language: 'en', cache });
      expect(second.segments[0]).toBe(first.segments[0]);
      expect(second.segments).toHaveLength(2);
    });

    it('returns the very same array when no option has an effect', () => {
      const lines = [seg(1, 0, 1, 'Um, hello.')];
      expect(tidy(lines, { fillers: false, paragraphs: false, language: 'en' }).segments).toBe(lines);
      expect(tidy(lines, { fillers: true, paragraphs: false, language: 'hi' }).segments[0]).toBe(lines[0]);
    });

    it('cleans 3,000 lines well within a second', () => {
      const lines = Array.from({ length: 3000 }, (_, i) =>
        seg(i, i * 3, i * 3 + 2.5, i % 3 === 0 ? `Um, so this is, uh, line number ${i}. And, er, more.` : `Plain line ${i} without sounds, honest.`, {
          words: wordsOf(i % 3 === 0 ? `Um, so this is, uh, line number ${i}. And, er, more.` : `Plain line ${i} without sounds, honest.`),
        }),
      );
      const t0 = performance.now();
      const out = tidy(lines, { fillers: true, paragraphs: true, language: 'en' });
      const ms = performance.now() - t0;
      expect(out.segments.length).toBeGreaterThan(0);
      expect(ms).toBeLessThan(700);
    });
  });
});

describe('tidy text: readable paragraphs', () => {
  const run = (lines: Seg[], language: string | null = 'en') => tidy(lines, { fillers: false, paragraphs: true, language });

  it('joins lines that follow each other closely and starts a new paragraph after a pause of 1.5 seconds', () => {
    const out = run([seg(1, 0, 2, 'First line.'), seg(2, 2.3, 4, 'Second line.'), seg(3, 5.5, 7, 'After a pause.'), seg(4, 7.1, 8, 'And on.')]).segments;
    expect(out.map((p) => p.text)).toEqual(['First line. Second line.', 'After a pause. And on.']);
  });

  it('breaks at a pause of exactly 1.5 seconds and not at 1.4', () => {
    expect(run([seg(1, 0, 2, 'One.'), seg(2, 3.5, 4, 'Two.')]).segments).toHaveLength(2);
    expect(run([seg(1, 0, 2, 'One.'), seg(2, 3.4, 4, 'Two.')]).segments).toHaveLength(1);
    // times come rounded to 2 decimals: 11.34 - 9.84 is not exactly 1.5 in floating point
    expect(run([seg(1, 8, 9.84, 'One.'), seg(2, 11.34, 12, 'Two.')]).segments).toHaveLength(2);
  });

  it('keeps the id and the start of the first line, and ends with the last line', () => {
    const [p] = run([seg(5, 10, 12, 'One.'), seg(6, 12.2, 15, 'Two.')]).segments;
    expect(p).toMatchObject({ id: 5, start: 10, end: 15 });
  });

  it('starts a new paragraph after five sentences, at a line that ends a sentence', () => {
    const lines = Array.from({ length: 7 }, (_, i) => seg(i, i * 2, i * 2 + 1.5, `Sentence number ${i + 1}.`));
    const out = run(lines);
    expect(PARAGRAPH_SENTENCES).toBe(5);
    expect(out.segments).toHaveLength(2);
    expect(out.segments[0].text.split('. ').length).toBe(5);
    expect(out.sources?.map((s) => s.length)).toEqual([5, 2]);
  });

  it('never splits a sentence: with no sentence end at a line break, the paragraph goes on', () => {
    const out = run([seg(1, 0, 2, 'A. B. C. D. E. And then we said'), seg(2, 2.1, 4, 'something else. Next.'), seg(3, 4.1, 5, 'More.')]).segments;
    expect(out.map((p) => p.text)).toEqual(['A. B. C. D. E. And then we said something else. Next.', 'More.']);
  });

  it('counts the marks of other scripts as sentence ends (Hindi, Arabic)', () => {
    const hi = Array.from({ length: 6 }, (_, i) => seg(i, i * 2, i * 2 + 1.5, `यह वाक्य ${i + 1} है।`));
    expect(run(hi, 'hi').segments).toHaveLength(2);
    const ar = Array.from({ length: 6 }, (_, i) => seg(i, i * 2, i * 2 + 1.5, `هل هذا السؤال ${i + 1}؟`));
    expect(run(ar, 'ar').segments).toHaveLength(2);
  });

  it.each(['th', 'zh', 'ja', 'yue'])('%s: only a pause starts a paragraph, never the count of sentences', (language) => {
    const lines = Array.from({ length: 12 }, (_, i) => seg(i, i * 2, i * 2 + 1.5, `ประโยค ${i + 1}。 文${i + 1}。`));
    expect(run(lines, language).segments).toHaveLength(1);
    lines[6] = { ...lines[6], start: 20, end: 21.5 };
    for (let i = 7; i < 12; i++) lines[i] = { ...lines[i], start: 22 + i, end: 23 + i };
    expect(run(lines, language).segments.length).toBeGreaterThan(1);
  });

  it('joins Chinese and Japanese lines without a space, other languages with one', () => {
    expect(run([seg(1, 0, 1, '今天天气很好。'), seg(2, 1.1, 2, '我们出去吧。')], 'zh').segments[0].text).toBe('今天天气很好。我们出去吧。');
    expect(run([seg(1, 0, 1, 'สวัสดีครับ'), seg(2, 1.1, 2, 'ยินดีที่ได้รู้จัก')], 'th').segments[0].text).toBe('สวัสดีครับ ยินดีที่ได้รู้จัก');
    expect(run([seg(1, 0, 1, 'Hola.'), seg(2, 1.1, 2, 'Buenos días.')], 'es').segments[0].text).toBe('Hola. Buenos días.');
  });

  it('merges the words, so the words add up to the paragraph and keep their own timing', () => {
    const a = seg(1, 0, 2, 'Hello there', { words: wordsOf('Hello there') });
    const b = seg(2, 2.2, 4, 'my friend', { words: wordsOf('my friend') });
    const [p] = run([a, b]).segments;
    expect(p.text).toBe('Hello there my friend');
    expect((p.words ?? []).map((w) => w.word).join('').trim()).toBe(p.text);
    expect((p.words ?? []).length).toBe(4);
  });

  it('has no words when one of the lines has none', () => {
    const [p] = run([seg(1, 0, 2, 'Hello there', { words: wordsOf('Hello there') }), seg(2, 2.2, 4, 'my friend')]).segments;
    expect(p.words).toBeNull();
  });

  it('takes the lowest confidence of its lines and the edited mark of any', () => {
    const [p] = run([seg(1, 0, 1, 'One.', { confidence: 0.9 }), seg(2, 1.1, 2, 'Two.', { confidence: 0.3, edited: true })]).segments;
    expect(p.confidence).toBe(0.3);
    expect(p.edited).toBe(true);
  });

  it('measures a pause over the stored lines, so dropping a line that was only a sound makes no break', () => {
    const lines = [seg(1, 0, 2, 'We began.'), seg(2, 2.5, 3.5, 'Um.'), seg(3, 4, 6, 'Then we went on.')];
    expect(tidy(lines, { fillers: true, paragraphs: true, language: 'en' }).segments).toHaveLength(1);
    expect(tidy(lines, { fillers: false, paragraphs: true, language: 'en' }).segments).toHaveLength(1);
    // a real pause stays a pause, with or without the dropped line in it
    const paused = [seg(1, 0, 2, 'We began.'), seg(2, 4, 4.5, 'Um.'), seg(3, 4.6, 6, 'Then we went on.')];
    expect(tidy(paused, { fillers: true, paragraphs: true, language: 'en' }).segments).toHaveLength(2);
  });

  it('joins a filler-free paragraph from the cleaned text', () => {
    const lines = [seg(1, 0, 2, 'Um, hello there.'), seg(2, 2.2, 3, 'Uh, how are you?')];
    expect(tidy(lines, { fillers: true, paragraphs: true, language: 'en' }).segments[0].text).toBe('Hello there. How are you?');
  });

  it('returns the stored lines behind each paragraph', () => {
    const lines = [seg(1, 0, 1, 'One.'), seg(2, 1.1, 2, 'Two.'), seg(3, 6, 7, 'Three.')];
    const out = run(lines);
    expect(out.sources?.map((s) => s.map((x) => x.id))).toEqual([[1, 2], [3]]);
  });

  it('marks every paragraph, so formats.ts never joins two of them', () => {
    const lines = [seg(1, 0, 1, 'One.'), seg(2, 1.1, 2, 'Two.'), seg(3, 3.55, 4.2, 'Three.'), seg(4, 4.3, 5, 'Four.')];
    // a pause of 1.55 s: the usual rule (more than 1.6 s) would join the two paragraphs, the tidy one does not
    expect(toPlain(lines)).toBe('One. Two. Three. Four.');
    const out = tidy(lines, { fillers: false, paragraphs: true, language: 'en' }).segments;
    expect(out.every(isParagraphSegment)).toBe(true);
    expect(lines.some(isParagraphSegment)).toBe(false);
    expect(toPlain(out)).toBe('One. Two.\n\nThree. Four.');
  });

  it('does not change the lines it was given', () => {
    const lines = [seg(1, 0, 1, 'Um, one.'), seg(2, 1.1, 2, 'Two.')];
    const frozen = JSON.stringify(lines);
    tidy(lines, { fillers: true, paragraphs: true, language: 'en' });
    expect(JSON.stringify(lines)).toBe(frozen);
  });

  it('handles no lines and one line', () => {
    expect(run([]).segments).toEqual([]);
    expect(run([seg(1, 0, 1, 'Only.')]).segments.map((s) => s.text)).toEqual(['Only.']);
  });
});

describe('tidy text: downloads', () => {
  const lines = [
    seg(1, 0, 2, 'Um, hello and welcome.', { words: wordsOf('Um, hello and welcome.') }),
    seg(2, 2.2, 4, 'Uh, today we talk.', { words: wordsOf('Uh, today we talk.') }),
    seg(3, 4.1, 5, 'Um.'),
    seg(4, 9, 11, 'After a break.', { words: wordsOf('After a break.') }),
  ];
  const job = { title: 'Talk', language: 'en', duration: 11, options: { model: 'small', task: 'transcribe' }, stats: { word_count: 99, segment_count: 4 } as unknown as Stats, segments: lines };

  it('with both on: one line per paragraph in the text with times, in Markdown and in plain text', () => {
    const t = tidyJob(job, { fillers: true, paragraphs: true });
    expect(toTxt(t.segments)).toBe('[00:00] Hello and welcome. Today we talk.\n[00:09] After a break.');
    expect(toPlain(t.segments)).toBe('Hello and welcome. Today we talk.\n\nAfter a break.');
    expect(toMarkdown(t)).toContain('**[00:00]** Hello and welcome. Today we talk.');
  });

  it('with only the sounds removed: the usual lines and paragraphs, without the sounds and without the empty line', () => {
    const t = tidyJob(job, { fillers: true, paragraphs: false });
    expect(toTxt(t.segments)).toBe('[00:00] Hello and welcome.\n[00:02] Today we talk.\n[00:09] After a break.');
  });

  it('subtitles: no sound in a cue, no cue for a line that was only a sound, and no cue is merged', () => {
    const t = tidyJob(job, { fillers: true, paragraphs: false });
    const srt = toSrt(t.segments);
    expect(srt).not.toMatch(/\bU[mh]\b/);
    expect(srt).toContain('Hello and welcome.');
    expect(srt).toContain('After a break.');
    expect(srt.trim().split('\n\n').length).toBeLessThanOrEqual(3);
    const vtt = toVtt(t.segments);
    expect(vtt.startsWith('WEBVTT')).toBe(true);
    expect(vtt).not.toMatch(/\bU[mh]\b/);
  });

  it('works out the statistics again from the tidy lines, and leaves a job with no statistics alone', () => {
    const t = tidyJob(job, { fillers: true, paragraphs: true });
    expect(t.stats).toMatchObject({ word_count: 9, segment_count: 2 });
    const bare = tidyJob({ ...job, stats: null }, { fillers: true, paragraphs: false });
    expect(bare.stats).toBeNull();
  });

  it('takes the language from the job: English after a translation, the transcript language otherwise', () => {
    expect(tidyLanguage({ language: 'hi', options: { task: 'translate' } })).toBe('en');
    expect(tidyLanguage({ language: 'de-AT', options: { task: 'transcribe' } })).toBe('de');
    expect(tidyLanguage({ language: null })).toBeNull();
    const translated = tidyJob({ ...job, language: 'hi', options: { task: 'translate' } }, { fillers: true, paragraphs: false });
    expect(translated.segments[0].text).toBe('Hello and welcome.');
    const hindi = tidyJob({ ...job, language: 'hi', options: { task: 'transcribe' } }, { fillers: true, paragraphs: false });
    expect(hindi.segments[0].text).toBe('Um, hello and welcome.');
  });

  it('returns the job itself when no option is on', () => {
    expect(tidyJob(job, { fillers: false, paragraphs: false })).toBe(job);
  });
});
