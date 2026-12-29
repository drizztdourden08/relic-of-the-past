/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { DateText } from '@drizztdourden08/tessera/composites';
import { Card, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import { useSecondsUntil } from '../behavior/useSecondsUntil';
import { LONG_WAIT_S, MS_PER_SECOND } from '../RaceStart.constants';
import type { RaceCountdownCardProps } from '../RaceStart.type';

const RaceCountdownCard = ({ name, code, startsAt }: RaceCountdownCardProps) => {
  const t = useT();
  const seconds = useSecondsUntil(startsAt);
  return (
    <Card className="race-start__card">
      <Stack gap="md" align="center">
        <Text variant="overline" tone="faint">{t('race:start.in', { name })}</Text>
        <Text className="race-start__seconds" role="timer" mono numeric>{seconds < LONG_WAIT_S ? seconds : formatRunTime(seconds * MS_PER_SECOND)}</Text>
        {seconds >= LONG_WAIT_S && <DateText value={startsAt} format="time" />}
        <Text className="race-start__code" mono>{code}</Text>
        <Text variant="caption" mono numeric>{t('widgets:timer.realTime', { time: formatRunTime(0) })}</Text>
      </Stack>
    </Card>
  );
};

export { RaceCountdownCard };
