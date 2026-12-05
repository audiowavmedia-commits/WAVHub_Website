import { describe, it, expect, vi } from 'vitest';

// blog.ts imports the airo-content Vite virtual module at load time; stub it so the pure
// date helper can be exercised in a plain test process.
vi.mock('virtual:content', () => ({ blog: [] }));

import { formatPostDate } from '../blog';

describe('formatPostDate', () => {
  const midnightUtcDateOnly: string = '2026-07-21T00:00:00.000Z';

  it('renders the stored calendar day, not the viewer local day, for a midnight-UTC value', () => {
    expect(formatPostDate(midnightUtcDateOnly, 'short')).toBe('Jul 21, 2026');
    expect(formatPostDate(midnightUtcDateOnly, 'long')).toBe('July 21, 2026');
    expect(formatPostDate(midnightUtcDateOnly, 'full')).toBe('Tuesday, July 21, 2026');
  });

  it('defaults to the long format', () => {
    expect(formatPostDate(midnightUtcDateOnly)).toBe('July 21, 2026');
  });

  it('does not roll back to the previous day in a western timezone', () => {
    const augustFirst: string = '2026-08-01T00:00:00.000Z';
    expect(formatPostDate(augustFirst, 'long')).toBe('August 1, 2026');
    expect(formatPostDate(augustFirst, 'long')).not.toContain('July 31');
  });
});
