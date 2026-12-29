/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import { runStatusText } from '../behavior/run-status-text';
import { RacePlaceLine } from './RacePlaceLine';
import type { RunFooterProps } from './RunFooter.type';

const RunFooter = ({ view, showCode }: RunFooterProps) => {
  const t = useT();
  const { counts, sittings, penaltyMs, code, race } = view;
  const status = runStatusText(view, t);

  return (
    <Box className="timer-widget__footer">
      {race !== null && <Text variant="caption" mono>{t('race:widget-code', { code: race.code })}</Text>}
      {race !== null && <RacePlaceLine />}
      {status !== null && <Text className="timer-widget__status">{status}</Text>}
      <Text variant="caption" tone="faint" numeric className="timer-widget__detail">
        {t('widgets:timer.counts', { sittings, deaths: counts.deaths, loads: counts.stateLoads })}
      </Text>
      {penaltyMs > 0 && <Text variant="caption" tone="faint" numeric className="timer-widget__detail">{t('widgets:timer.penalty', { time: formatRunTime(penaltyMs) })}</Text>}
      {showCode && code !== null && <Text variant="caption" tone="faint" mono>{code}</Text>}
    </Box>
  );
};

export { RunFooter };
