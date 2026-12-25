import { beforeEach, describe, expect, it } from 'vitest';
import { impactTime, useCourt } from '../src/nazarick/store';

beforeEach(() => useCourt.getState().enter());

describe('court interaction', () => {
  it('waits for both actors before accepting hover and resets after leaving', () => {
    const court = useCourt.getState();
    court.hover(true);
    expect(useCourt.getState().guardian).toBe('loading');
    court.ready();
    court.hover(true);
    expect(useCourt.getState().guardian).toBe('aware');
    court.advance('aware', 'present');
    court.hover(false);
    expect(useCourt.getState().guardian).toBe('reset');
    court.advance('reset', 'idle');
    expect(useCourt.getState().guardian).toBe('idle');
  });

  it('accepts one selection and ignores pointer exit after committing', () => {
    const court = useCourt.getState();
    court.ready();
    expect(court.select()).toBe(true);
    expect(court.select()).toBe(false);
    court.hover(false);
    expect(useCourt.getState().guardian).toBe('selected');
    expect(impactTime).toBeGreaterThan(0);
    court.advance('selected', 'transition');
    expect(useCourt.getState().locked).toBe(true);
    court.clear();
    expect(useCourt.getState()).toMatchObject({ locked: false, guardian: 'idle' });
  });

  it('ignores stale animation events after route cancellation', () => {
    const court = useCourt.getState();
    court.select();
    court.enter();
    court.advance('selected', 'transition');
    expect(useCourt.getState()).toMatchObject({ locked: false, guardian: 'loading' });
  });

  it('retains the motion choice and supports selection after asset failure', () => {
    const court = useCourt.getState();
    court.setReduced(true);
    court.fail();
    expect(useCourt.getState().guardian).toBe('error');
    expect(court.select()).toBe(true);
    court.clear();
    expect(useCourt.getState()).toMatchObject({ locked: false, guardian: 'error', reduced: true });
  });
});
