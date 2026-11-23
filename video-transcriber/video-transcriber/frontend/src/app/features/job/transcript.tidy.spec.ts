import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Segment, SegmentEdit } from '../../core/models';
import { TidyService } from '../../core/tidy.service';
import { TranscriptView } from './transcript';

function seg(id: number, start: number, end: number, text: string, extra: Partial<Segment> = {}): Segment {
  return { id, start, end, text, words: null, confidence: 0.9, ...extra };
}

vi.setConfig({ testTimeout: 30_000 });

/** An interview as the engine makes it: a sound here and there, and one line per subtitle cue. */
const interview = () => [
  seg(1, 0, 2, 'Um, welcome to the show.'),
  seg(2, 2.2, 4, 'Today we talk about, uh, the weather.'),
  seg(3, 4.2, 5, 'Uh.'),
  seg(4, 5.1, 7, 'It is, you know, quite nice.'),
  seg(5, 10, 12, 'Hmm.'),
  seg(6, 12.1, 14, 'Hmm, so what is next?'),
];

describe('TranscriptView: tidy text', () => {
  let fixture: ComponentFixture<TranscriptView>;
  let view: TranscriptView;
  let saved: SegmentEdit[][];
  let sought: number[];

  function setup(segments: Segment[], inputs: { language?: string | null; live?: boolean; activeSegment?: number | null; hasMedia?: boolean } = {}) {
    fixture = TestBed.createComponent(TranscriptView);
    view = fixture.componentInstance;
    saved = [];
    sought = [];
    view.save.subscribe((e) => saved.push(e));
    view.seek.subscribe((t) => sought.push(t));
    fixture.componentRef.setInput('segments', segments);
    fixture.componentRef.setInput('language', inputs.language === undefined ? 'en' : inputs.language);
    for (const name of ['live', 'activeSegment', 'hasMedia'] as const) if (inputs[name] !== undefined) fixture.componentRef.setInput(name, inputs[name]);
    fixture.detectChanges();
  }

  const el = () => fixture.nativeElement as HTMLElement;
  const rowTexts = () => Array.from(el().querySelectorAll('.seg')).map((r) => (r.querySelector('.words') as HTMLElement).textContent);
  const rowIds = () => Array.from(el().querySelectorAll('.seg')).map((r) => Number((r as HTMLElement).dataset['id']));
  const rowOf = (id: number) => el().querySelector(`[data-id="${id}"]`) as HTMLElement;
  const toggle = (name: 'Remove filler sounds' | 'Readable paragraphs') => {
    const label = Array.from(el().querySelectorAll('.tidy label.switch')).find((l) => l.textContent?.includes(name)) as HTMLElement;
    const box = label.querySelector('input') as HTMLInputElement;
    box.checked = !box.checked;
    box.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    return box;
  };

  beforeEach(() => {
    vi.useFakeTimers();
    sessionStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
    vi.stubGlobal('confirm', vi.fn(() => true));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  describe('the switches', () => {
    it('are two real switches in a labelled group, off at first, each with a description', () => {
      setup(interview());
      const group = el().querySelector('.tidy') as HTMLElement;
      expect(group.getAttribute('role')).toBe('group');
      expect(group.getAttribute('aria-label')).toBe('Tidy text');
      const boxes = Array.from(group.querySelectorAll('input[type="checkbox"]')) as HTMLInputElement[];
      expect(boxes.map((b) => b.getAttribute('role'))).toEqual(['switch', 'switch']);
      expect(boxes.map((b) => b.checked)).toEqual([false, false]);
      expect(group.textContent).toContain('Remove filler sounds');
      expect(group.textContent).toContain('Readable paragraphs');
      for (const b of boxes) {
        const desc = el().querySelector(`#${b.getAttribute('aria-describedby')}`) as HTMLElement;
        expect(desc.textContent?.trim().length).toBeGreaterThan(20);
      }
      expect(el().querySelector('.tidy-note')?.textContent).toContain('Your saved transcript is not changed.');
    });

    it('sit with the other switch in the toolbar, are reachable with the keyboard and say On or Off', () => {
      setup(interview());
      expect(el().querySelectorAll('.toolbar label.switch').length).toBe(3);
      const first = el().querySelector('.tidy label.switch') as HTMLElement;
      expect(first.querySelector('.onoff')?.textContent).toBe('Off');
      expect((first.querySelector('input') as HTMLInputElement).tabIndex).toBe(0);
      toggle('Remove filler sounds');
      expect(first.querySelector('.onoff')?.textContent).toBe('On');
    });

    it('show nothing while the transcript is still being made, and the live text is not tidied', () => {
      setup(interview(), { live: true });
      expect(el().querySelector('.tidy')).toBeNull();
      TestBed.inject(TidyService).fillers.set(true);
      fixture.detectChanges();
      expect(view.tidyOn()).toBe(false);
      expect(rowTexts()[0]).toBe('Um, welcome to the show.');
    });

    it('are remembered for the session', async () => {
      setup(interview());
      toggle('Readable paragraphs');
      await fixture.whenStable();
      expect(JSON.parse(sessionStorage.getItem('vt-tidy') ?? '{}')).toEqual({ fillers: false, paragraphs: true });
    });
  });

  describe('Remove filler sounds', () => {
    it('shows the lines without um and uh, drops the line that was only a sound, and keeps the answer "Hmm."', () => {
      setup(interview());
      expect(rowTexts()).toHaveLength(6);
      toggle('Remove filler sounds');
      expect(rowIds()).toEqual([1, 2, 4, 5, 6]);
      expect(rowTexts()).toEqual([
        'Welcome to the show.',
        'Today we talk about, the weather.',
        'It is, you know, quite nice.',
        'Hmm.',
        'So what is next?',
      ]);
    });

    it('does not change the stored transcript, and turning it off brings every line back', () => {
      const lines = interview();
      const before = JSON.stringify(lines);
      setup(lines);
      toggle('Remove filler sounds');
      toggle('Remove filler sounds');
      expect(JSON.stringify(lines)).toBe(before);
      expect(view.segments()).toBe(lines);
      expect(rowTexts()[0]).toBe('Um, welcome to the show.');
      expect(rowIds()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it('leaves a language with no list alone and says so', () => {
      setup(interview(), { language: 'hi' });
      toggle('Remove filler sounds');
      expect(rowTexts()[0]).toBe('Um, welcome to the show.');
      expect(el().querySelector('.tidy-note')?.textContent).toContain('not removed for this language yet');
    });

    it('does not say so for a language that has a list', () => {
      setup(interview(), { language: 'en' });
      toggle('Remove filler sounds');
      expect(el().querySelector('.tidy-note')?.textContent).not.toContain('not removed for this language');
    });

    it('keeps the unsure marks on the words that are left', () => {
      const words = [
        { start: 0, end: 0.3, word: ' Um,', probability: 0.9 },
        { start: 0.3, end: 0.6, word: ' welcome', probability: 0.3 },
        { start: 0.6, end: 1, word: ' back', probability: 0.9 },
      ];
      setup([seg(1, 0, 1, 'Um, welcome back', { words })]);
      toggle('Remove filler sounds');
      const marked = Array.from(rowOf(1).querySelectorAll('.w.low')).map((w) => w.textContent?.trim());
      expect(marked).toEqual(['Welcome']);
      expect(rowTexts().map((t) => t?.trim())).toEqual(['Welcome back']);
    });

    it('keeps the space after a sound removed in the middle of a line that has underlined words', () => {
      const text = 'Well, that is a good question. Hmm, the short answer is that it varies.';
      const words = text.split(' ').map((w, i) => ({ start: i, end: i + 1, word: ` ${w}`, probability: w === 'varies.' ? 0.3 : 0.95 }));
      setup([seg(1, 0, 12, text, { words })]);
      toggle('Remove filler sounds');
      expect(rowTexts()[0]?.trim()).toBe('Well, that is a good question. The short answer is that it varies.');
      expect(Array.from(rowOf(1).querySelectorAll('.w.low')).map((w) => w.textContent?.trim())).toEqual(['varies.']);
    });

    it('the pencil opens the stored line with its sounds, and saving changes that line only', () => {
      setup(interview());
      toggle('Remove filler sounds');
      (rowOf(2).querySelector('button.pencil') as HTMLButtonElement).click();
      expect(view.editingId()).toBe(2);
      expect(view.draft).toBe('Today we talk about, uh, the weather.');
      view.draft = 'Today we talk about, uh, the climate.';
      view.commit(view.segments()[1]);
      expect(saved).toEqual([[{ id: 2, text: 'Today we talk about, uh, the climate.' }]]);
    });

    it('opening a tidy line and saving it unchanged saves nothing', () => {
      setup(interview());
      toggle('Remove filler sounds');
      (rowOf(1).querySelector('button.pencil') as HTMLButtonElement).click();
      fixture.detectChanges();
      view.commit({ ...view.segments()[0], text: 'Welcome to the show.' }); // what a row of the tidy list passes
      expect(saved).toEqual([]);
    });

    it('deleting a tidy line sends the stored line', () => {
      setup(interview());
      toggle('Remove filler sounds');
      (rowOf(1).querySelector('button.pencil') as HTMLButtonElement).click();
      view.remove({ ...view.segments()[0], text: 'Welcome to the show.' });
      expect(saved).toEqual([[{ id: 1, text: 'Um, welcome to the show.', deleted: true }]]);
    });

    it('search finds the text that is shown, not the sound that is hidden', () => {
      setup(interview());
      toggle('Remove filler sounds');
      view.query.set('uh');
      expect(view.matches()).toEqual([]);
      view.query.set('weather');
      expect(view.matches()).toEqual([2]);
    });

    it('Replace changes the stored lines, as it does without the switch', () => {
      setup(interview());
      toggle('Remove filler sounds');
      view.query.set('weather');
      expect(view.replaceCount()).toBe(1);
      view.replacement.set('climate');
      view.replaceAll();
      expect(saved).toEqual([[{ id: 2, text: 'Today we talk about, uh, the climate.' }]]);
    });

    it('the line under the playhead is found among the shown lines', () => {
      setup(interview(), { activeSegment: 6 });
      toggle('Remove filler sounds');
      expect(view.activeId()).toBe(6);
      fixture.componentRef.setInput('activeSegment', 3); // a dropped line: no row to light up
      fixture.detectChanges();
      expect(view.activeId()).toBeNull();
    });
  });

  describe('Readable paragraphs', () => {
    it('joins the lines into paragraphs, each showing the time of its first line', () => {
      setup(interview());
      toggle('Readable paragraphs');
      expect(rowIds()).toEqual([1, 5]);
      expect(rowTexts()).toEqual([
        'Um, welcome to the show. Today we talk about, uh, the weather. Uh. It is, you know, quite nice.',
        'Hmm. Hmm, so what is next?',
      ]);
      expect(Array.from(el().querySelectorAll('.seg .ts')).map((t) => t.textContent)).toEqual(['00:00', '00:10']);
    });

    it('both switches together: a clean paragraph', () => {
      setup(interview());
      toggle('Readable paragraphs');
      toggle('Remove filler sounds');
      expect(rowTexts()).toEqual(['Welcome to the show. Today we talk about, the weather. It is, you know, quite nice.', 'Hmm. So what is next?']);
    });

    it('turning it off brings the lines back', () => {
      setup(interview());
      toggle('Readable paragraphs');
      toggle('Readable paragraphs');
      expect(rowIds()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it('a paragraph of several lines has no pencil and the note says how to edit; a single line keeps its pencil', () => {
      setup([...interview().slice(0, 2), seg(9, 30, 31, 'Alone.')]);
      toggle('Readable paragraphs');
      expect(rowIds()).toEqual([1, 9]);
      expect(rowOf(1).querySelector('button.pencil')).toBeNull();
      expect(rowOf(9).querySelector('button.pencil')).not.toBeNull();
      expect(el().querySelector('.tidy-note')?.textContent).toContain('Turn off Readable paragraphs to edit a line.');
    });

    it('a click on the time of a paragraph plays from its first line', () => {
      setup(interview(), { hasMedia: true });
      toggle('Readable paragraphs');
      (rowOf(5).querySelector('button.ts') as HTMLButtonElement).click();
      expect(sought).toEqual([10]);
    });

    it('the paragraph that holds the playing line is the active one', () => {
      setup(interview(), { activeSegment: 4, hasMedia: true });
      toggle('Readable paragraphs');
      expect(view.activeId()).toBe(1);
      expect(rowOf(1).classList.contains('active')).toBe(true);
      expect(rowOf(5).classList.contains('active')).toBe(false);
    });

    it('search finds a word across the paragraphs, and Replace still works on the stored lines', () => {
      setup(interview());
      toggle('Readable paragraphs');
      view.query.set('the');
      expect(view.matches()).toEqual([1]); // one paragraph, three lines
      expect(view.replaceCount()).toBe(2); // the lines that say "the"
      view.replacement.set('a');
      view.replaceAll();
      expect(saved[0].map((e) => e.id)).toEqual([1, 2]);
    });

    it('saves a line that is open in its editor when a switch is flipped', () => {
      setup(interview());
      (rowOf(2).querySelector('button.pencil') as HTMLButtonElement).click();
      view.draft = 'Today we talk about the weather.';
      toggle('Readable paragraphs');
      expect(saved).toEqual([[{ id: 2, text: 'Today we talk about the weather.' }]]);
      expect(view.editingId()).toBeNull();
    });
  });

  describe('a long transcript', () => {
    it('tidies 3,000 lines in well under a second and shows the first rows at once', () => {
      const lines = Array.from({ length: 3000 }, (_, i) => seg(i, i * 2, i * 2 + 1.5, i % 2 ? `Um, this is line number ${i}.` : `Another line, uh, number ${i}. Short.`));
      setup(lines);
      const svc = TestBed.inject(TidyService);
      const t0 = performance.now();
      svc.fillers.set(true);
      svc.paragraphs.set(true);
      const rows = view.rows(); // the tidy copy of all 3,000 lines, and the rows of the first of them
      const ms = performance.now() - t0;
      expect(rows.length).toBeGreaterThan(0);
      expect(ms).toBeLessThan(1000);
      fixture.detectChanges();
      expect(rowTexts()[0]).not.toMatch(/\b(?:Um|uh)\b/);
    });
  });
});
