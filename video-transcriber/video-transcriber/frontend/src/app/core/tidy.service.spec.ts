import { TestBed } from '@angular/core/testing';
import { IS_BROWSER } from './platform';
import { TidyService } from './tidy.service';

describe('TidyService', () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('starts with both switches off', () => {
    const svc = TestBed.inject(TidyService);
    expect(svc.fillers()).toBe(false);
    expect(svc.paragraphs()).toBe(false);
    expect(svc.active()).toBe(false);
  });

  it('is active when either switch is on', () => {
    const svc = TestBed.inject(TidyService);
    svc.paragraphs.set(true);
    expect(svc.active()).toBe(true);
    svc.paragraphs.set(false);
    svc.fillers.set(true);
    expect(svc.active()).toBe(true);
  });

  it('remembers the choice for the session and reads it back', async () => {
    const svc = TestBed.inject(TidyService);
    svc.fillers.set(true);
    TestBed.tick();
    expect(JSON.parse(sessionStorage.getItem('vt-tidy') ?? '{}')).toEqual({ fillers: true, paragraphs: false });
    TestBed.resetTestingModule();
    const again = TestBed.inject(TidyService);
    expect(again.fillers()).toBe(true);
    expect(again.paragraphs()).toBe(false);
  });

  it('ignores what it cannot understand', () => {
    sessionStorage.setItem('vt-tidy', '{"fillers":"yes","paragraphs":1}');
    const svc = TestBed.inject(TidyService);
    expect(svc.fillers()).toBe(false);
    expect(svc.paragraphs()).toBe(false);
    TestBed.resetTestingModule();
    sessionStorage.setItem('vt-tidy', 'not json');
    expect(TestBed.inject(TidyService).active()).toBe(false);
  });

  it('works when the browser blocks storage', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const svc = TestBed.inject(TidyService);
    expect(() => {
      svc.fillers.set(true);
      TestBed.tick();
    }).not.toThrow();
    expect(svc.fillers()).toBe(true);
  });

  it('does not touch storage while a page is prerendered', () => {
    const set = vi.spyOn(Storage.prototype, 'setItem');
    TestBed.configureTestingModule({ providers: [{ provide: IS_BROWSER, useValue: false }] });
    const svc = TestBed.inject(TidyService);
    svc.fillers.set(true);
    TestBed.tick();
    expect(set).not.toHaveBeenCalled();
  });
});
