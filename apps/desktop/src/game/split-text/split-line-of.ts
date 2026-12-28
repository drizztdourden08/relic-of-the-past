/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { formatGap, formatRunTime } from '@rotp/run-record';
import type { SplitRow } from '@rotp/run-record';
import { splitLabel } from './split-label';
import type { SplitClock, SplitLine, SplitLinePace } from './split-text.type';

const paceOf = (gapMs: number | null): SplitLinePace => {
  if (gapMs === null || gapMs === 0) return 'none';
  return gapMs < 0 ? 'ahead' : 'behind';
};

const timeOf = (row: SplitRow, clock: SplitClock): string | null => {
  const ms = clock === 'real' ? row.realMs : row.gameMs;
  return ms === null ? null : formatRunTime(ms);
};

const splitLineOf = (row: SplitRow, clock: SplitClock, t: I18n['t']): SplitLine => ({
  id: row.id,
  name: splitLabel(row, t),
  gap: row.gapMs === null ? null : formatGap(row.gapMs),
  time: timeOf(row, clock),
  pace: paceOf(row.gapMs),
  reached: row.reached,
});

export { splitLineOf };
