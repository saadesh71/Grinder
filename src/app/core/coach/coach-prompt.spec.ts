import { ROTATION } from '../../data/rotation.data';
import { contextBlock, SYSTEM_PROMPT } from './coach-prompt';

describe('SYSTEM_PROMPT', () => {
  it('embeds all 44 rotation rows', () => {
    for (const item of ROTATION) {
      expect(
        SYSTEM_PROMPT,
        `#${item.rotationNumber} ${item.title}`,
      ).toContain(`| ${item.rotationNumber} | `);
      expect(SYSTEM_PROMPT).toContain(item.title);
    }
  });

  it('marks applied items as applied', () => {
    expect(SYSTEM_PROMPT).toContain('| 34 | HLD (applied) | Design a URL Shortener |');
    expect(SYSTEM_PROMPT).toContain('| 44 | LLD (applied) | LRU Cache |');
  });

  it('keeps the profile, the three jobs, and the tone from PLAN.md', () => {
    expect(SYSTEM_PROMPT).toContain('4 years experience');
    expect(SYSTEM_PROMPT).toContain('REVISION WEAVING');
    expect(SYSTEM_PROMPT).toContain('NEW TOPIC PLANNING');
    expect(SYSTEM_PROMPT).toContain('PACE ADJUSTMENT');
    expect(SYSTEM_PROMPT).toContain('Not a cheerleader');
    expect(SYSTEM_PROMPT).toContain('15-minute timer rule');
  });

  it('is long enough to clear the 512-token prompt cache minimum', () => {
    // ~4 chars per token is the usual rough ratio; 4000 chars is a safe floor.
    expect(SYSTEM_PROMPT.length).toBeGreaterThan(4000);
  });
});

describe('contextBlock', () => {
  it('names the current item', () => {
    const block = contextBlock({
      currentItem: { number: 7, track: 'DSA', title: 'Sliding Window' },
      completedCount: 6,
      totalCount: 44,
      streak: 3,
    });
    expect(block).toContain('#7 (DSA) Sliding Window');
    expect(block).toContain('6 of 44');
    expect(block).toContain('3 day(s)');
  });

  it('says so when the rotation is finished', () => {
    expect(contextBlock({ currentItem: null })).toContain('mock interview mode');
  });

  it('reports a broken streak rather than a zero', () => {
    expect(contextBlock({ streak: 0 })).toContain('No active streak');
  });

  it('flags which of the three jobs is in play', () => {
    expect(contextBlock({ intent: 'revision' })).toContain('job 1');
    expect(contextBlock({ intent: 'new_topic' })).toContain('job 2');
    expect(contextBlock({ intent: 'pace' })).toContain('job 3');
    expect(contextBlock({ intent: 'nonsense' })).not.toContain('job ');
  });

  it('lists recent completions', () => {
    expect(contextBlock({ recentlyCompleted: ['#1 Arrays & Hashing'] })).toContain(
      '#1 Arrays & Hashing',
    );
  });
});
