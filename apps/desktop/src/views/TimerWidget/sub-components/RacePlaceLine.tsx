/* @layer renderer-widgets @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { ownRacePlace, useRaceLobbyStore } from '@app/stores/race-lobby-store';
import { gapText } from '../behavior/gap-text';

const RacePlaceLine = () => {
  const t = useT();
  const state = useRaceLobbyStore((s) => s.state);
  const own = useMemo(() => ownRacePlace({ state }), [state]);
  if (own === null) return null;
  const { place, racers, gap } = own;
  return (
    <>
      <Text className="timer-widget__status" numeric>{t('race-lobby:place.of', { place, racers })}</Text>
      {gap !== null && <Text variant="caption" tone="faint">{gapText(gap, t)}</Text>}
    </>
  );
};

export { RacePlaceLine };
