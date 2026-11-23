import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { JobsStore } from '../../core/jobs.store';
import { Job, Segment } from '../../core/models';
import { TRANSPORT } from '../../core/transport/token';
import type { Transport } from '../../core/transport/transport';
import { FakeEventSource, makeBrowserHealth, makeHealth, makeJob, silentLog } from '../../testing/fakes';
import { BURN_CLIENT } from './burn-panel';
import { JobPage } from './job';

const SEGMENTS: Segment[] = [{ id: 1, start: 0, end: 3, text: 'Hello there.', words: null, confidence: 0.9 }];

/** The job page's "Burn into video": who gets the button, and where the burner gets the video from. */
describe('JobPage: Burn into video', () => {
  let fixture: ComponentFixture<JobPage>;
  let page: JobPage;
  let ctl: HttpTestingController;

  function setup(job: Partial<Job>, o: { browser?: boolean } = {}) {
    TestBed.configureTestingModule({
      providers: [
        silentLog,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: BURN_CLIENT, useValue: () => ({ probe: () => new Promise(() => undefined), frame: () => new Promise(() => undefined), dispose: () => undefined }) },
      ],
    });
    ctl = TestBed.inject(HttpTestingController);
    const store = TestBed.inject(JobsStore);
    const health = o.browser === false ? makeHealth() : makeBrowserHealth();
    store.health.set(health);
    for (const r of ctl.match(() => true)) r.flush(r.request.url.endsWith('/health') ? health : []);
    TestBed.inject(Router).navigate = vi.fn(() => Promise.resolve(true)) as unknown as Router['navigate'];
    fixture = TestBed.createComponent(JobPage);
    page = fixture.componentInstance;
    fixture.componentRef.setInput('id', 'a');
    fixture.detectChanges();
    ctl.expectOne((r) => r.url === '/api/jobs/a' && r.method === 'GET').flush(makeJob({ id: 'a', status: 'done', media_kind: 'video', segments: SEGMENTS, ...job }));
    fixture.detectChanges();
  }

  /** the page asks the transport for the stored file; the HTTP transport of these specs has no such call, so give it one */
  const stored = (mediaFile: Transport['mediaFile']) => {
    (TestBed.inject(TRANSPORT) as Transport).mediaFile = mediaFile;
  };
  const el = () => fixture.nativeElement as HTMLElement;
  const burnButton = () => [...el().querySelectorAll('button')].find((b) => b.textContent!.trim() === 'Burn into video') as HTMLButtonElement | undefined;

  beforeEach(() => {
    vi.useFakeTimers();
    FakeEventSource.reset();
    vi.stubGlobal('EventSource', FakeEventSource);
    Element.prototype.scrollIntoView = vi.fn();
    history.replaceState(null, '');
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('a finished video in the in-browser edition has the button, and it opens and closes the panel', () => {
    setup({});
    const b = burnButton();
    expect(b).toBeTruthy();
    expect(b!.getAttribute('aria-expanded')).toBe('false');
    expect(el().querySelector('app-burn-panel')).toBeNull();
    b!.click();
    fixture.detectChanges();
    expect(el().querySelector('app-burn-panel')).toBeTruthy();
    expect(burnButton()!.getAttribute('aria-expanded')).toBe('true');
    burnButton()!.click();
    fixture.detectChanges();
    expect(el().querySelector('app-burn-panel')).toBeNull();
  });

  it('an audio file has no button', () => {
    setup({ media_kind: 'audio' });
    expect(burnButton()).toBeUndefined();
  });

  it('a transcript with no text has no button', () => {
    setup({ segments: [] });
    expect(burnButton()).toBeUndefined();
  });

  it('a transcript that is still running has no button', () => {
    setup({ status: 'running' });
    expect(burnButton()).toBeUndefined();
  });

  it('the server edition has no button (the video is not in this browser)', () => {
    setup({}, { browser: false });
    expect(burnButton()).toBeUndefined();
  });

  it('opening another transcript closes the panel', () => {
    setup({});
    burnButton()!.click();
    fixture.detectChanges();
    expect(page.burnOpen()).toBe(true);
    fixture.componentRef.setInput('id', 'b');
    fixture.detectChanges();
    expect(page.burnOpen()).toBe(false);
    ctl.match((r) => r.url === '/api/jobs/b');
  });

  describe('where the burner gets the video', () => {
    it("takes the original file from the browser's own store, even when the page can only play it as audio", async () => {
      const file = new Blob(['original'], { type: 'video/x-matroska' });
      const mediaFile = vi.fn(() => of(file));
      setup({ media_url: 'blob:preview-wav' });
      stored(mediaFile);
      expect(await page.burnFile()).toBe(file);
      expect(mediaFile).toHaveBeenCalledWith('a');
    });

    it('falls back to the video the player holds', async () => {
      const played = new Blob(['played'], { type: 'video/mp4' });
      vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ blob: () => Promise.resolve(played) })));
      setup({ media_url: 'blob:video' });
      stored(() => of(null));
      expect(await page.burnFile()).toBe(played);
      expect(fetch).toHaveBeenCalledWith('blob:video');
    });

    it('is null when the page has no video at all', async () => {
      setup({ media_url: null });
      stored(() => of(null));
      expect(await page.burnFile()).toBeNull();
    });
  });
});
