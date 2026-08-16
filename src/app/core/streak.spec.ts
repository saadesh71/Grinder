import { previousIsoDate, toIsoDate } from './date';
import { advanceStreak, displayedStreak } from './streak';

describe('advanceStreak', () => {
  it('starts a streak on the first day of activity', () => {
    expect(advanceStreak({ streakCount: 0, lastActiveDate: null }, '2026-03-10')).toEqual({
      streakCount: 1,
      lastActiveDate: '2026-03-10',
    });
  });

  it('does not double-count a second interaction on the same day', () => {
    const state = { streakCount: 4, lastActiveDate: '2026-03-10' };
    expect(advanceStreak(state, '2026-03-10')).toBe(state);
  });

  it('increments when the previous activity was yesterday', () => {
    expect(advanceStreak({ streakCount: 4, lastActiveDate: '2026-03-09' }, '2026-03-10')).toEqual({
      streakCount: 5,
      lastActiveDate: '2026-03-10',
    });
  });

  it('resets to 1 after a missed day', () => {
    expect(advanceStreak({ streakCount: 9, lastActiveDate: '2026-03-07' }, '2026-03-10')).toEqual({
      streakCount: 1,
      lastActiveDate: '2026-03-10',
    });
  });

  it('carries across a month boundary', () => {
    expect(advanceStreak({ streakCount: 2, lastActiveDate: '2026-02-28' }, '2026-03-01')).toEqual({
      streakCount: 3,
      lastActiveDate: '2026-03-01',
    });
  });

  it('carries across a year boundary', () => {
    expect(advanceStreak({ streakCount: 6, lastActiveDate: '2025-12-31' }, '2026-01-01')).toEqual({
      streakCount: 7,
      lastActiveDate: '2026-01-01',
    });
  });
});

describe('displayedStreak', () => {
  it('shows the streak on the day it was earned', () => {
    expect(displayedStreak({ streakCount: 5, lastActiveDate: '2026-03-10' }, '2026-03-10')).toBe(5);
  });

  it('still shows the streak the day after, before it is broken', () => {
    expect(displayedStreak({ streakCount: 5, lastActiveDate: '2026-03-09' }, '2026-03-10')).toBe(5);
  });

  it('drops to zero once a day is missed', () => {
    expect(displayedStreak({ streakCount: 5, lastActiveDate: '2026-03-08' }, '2026-03-10')).toBe(0);
  });

  it('is zero before any activity', () => {
    expect(displayedStreak({ streakCount: 0, lastActiveDate: null }, '2026-03-10')).toBe(0);
  });
});

describe('previousIsoDate', () => {
  it('steps back over a leap day', () => {
    expect(previousIsoDate('2024-03-01')).toBe('2024-02-29');
  });

  it('steps back over a non-leap February', () => {
    expect(previousIsoDate('2026-03-01')).toBe('2026-02-28');
  });

  it('steps back over new year', () => {
    expect(previousIsoDate('2026-01-01')).toBe('2025-12-31');
  });

  it('agrees with toIsoDate for an ordinary day', () => {
    expect(previousIsoDate('2026-06-15')).toBe(toIsoDate(new Date(2026, 5, 14, 12)));
  });
});
