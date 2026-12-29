/* @layer renderer-widgets @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { formatGap } from '@rotp/run-record';
import type { RunView } from '@rotp/run-record';

const finishedText = (bestGapMs: number | null, t: I18n['t']): string =>
  (bestGapMs === null ? t('widgets:timer.finished') : t('widgets:timer.bestGap', { gap: formatGap(bestGapMs) }));

const raceStatusText = ({ status, marks }: Pick<RunView, 'status' | 'marks'>, t: I18n['t']): string | null => {
  if (status === 'finished') return t('race:end.finished');
  if (marks.includes('race-ended')) return t('race-lobby:end.ended');
  return status === 'given-up' ? t('race:end.forfeited') : null;
};

const runStatusText = ({ status, slot, bestGapMs, race, marks }: RunView, t: I18n['t']): string | null => {
  if (race !== null) return raceStatusText({ status, marks }, t);
  switch (status) {
    case 'break':
      return t('widgets:timer.break', { file: (slot ?? 0) + 1 });
    case 'finished':
      return finishedText(bestGapMs, t);
    case 'given-up':
      return t('widgets:timer.givenUp');
    case 'running':
    case 'none':
    case 'off':
      return null;
  }
};

export { runStatusText };
