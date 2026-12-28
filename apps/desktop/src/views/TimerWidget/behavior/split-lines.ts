/* @layer renderer-widgets @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SplitPace, SplitRowLine } from '@rotp/design';
import { formatGap, formatRunTime, rowWindow } from '@rotp/run-record';
import type { SplitRow } from '@rotp/run-record';
import { splitLabel } from '@app/game/split-text';
import type { RunSplitsProps } from '../sub-components/RunSplits.type';
import type { LargeClock } from '../TimerWidget.type';

const paceOf = (gapMs: number | null): SplitPace => {
  if (gapMs === null || gapMs === 0) return 'none';
  return gapMs < 0 ? 'ahead' : 'behind';
};

const timeOf = (row: SplitRow, large: LargeClock): string | null => {
  const ms = large === 'real' ? row.realMs : row.gameMs;
  return ms === null ? null : formatRunTime(ms);
};

const splitLines = ({ rows, large, count }: RunSplitsProps, t: I18n['t']): SplitRowLine[] =>
  rowWindow(rows, count).map((row) => ({
    id: row.id,
    name: splitLabel(row, t),
    gap: row.gapMs === null ? null : formatGap(row.gapMs),
    time: timeOf(row, large),
    pace: paceOf(row.gapMs),
    reached: row.reached,
  }));

export { splitLines };
