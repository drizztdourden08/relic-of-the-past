/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { SplitRows } from '@rotp/design';
import { rowWindow } from '@rotp/run-record';
import { splitLineOf } from '@app/game/split-text';
import { ROWS_VARIABLE, STATUS_KEYS } from '../TimerRoute.constants';
import type { TimerBoardProps } from '../TimerRoute.type';
import { TimerDigits } from './TimerDigits';

const TimerBoard = ({ timer, clock, rows }: TimerBoardProps) => {
  const t = useT();
  const lines = useMemo(() => timer.rows.map((row) => splitLineOf(row, clock, t)), [timer.rows, clock, t]);
  const shown = useMemo(() => rowWindow(timer.rows, rows).map((row) => splitLineOf(row, clock, t)), [timer.rows, rows, clock, t]);
  const statusKey = STATUS_KEYS[timer.status];
  const last = lines.findLast(({ reached, gap }) => reached && gap !== null);

  return (
    <Box className="stream-timer" data-status={timer.status} style={{ [ROWS_VARIABLE]: rows } as CSSProperties}>
      <TimerDigits timer={timer} clock={clock} />
      <Box className="stream-timer__state">
        {statusKey && <Text className="stream-timer__status">{t(statusKey)}</Text>}
        {last && <Text className="stream-timer__gap" data-pace={last.pace} mono numeric>{last.gap}</Text>}
      </Box>
      {shown.length > 0 && <SplitRows rows={shown} label={t('widgets:timer.splits')} className="stream-timer__splits" />}
    </Box>
  );
};

export { TimerBoard };
