/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { RaceStandings } from '@app/compounds/RaceStandings';
import { startRace } from '@app/game/run';
import type { RoomPeopleProps } from '../RaceRoom.type';
import { RoomRulesNote } from './RoomRulesNote';
import { RoomStart } from './RoomStart';

const RoomPeople = ({ rules, places, isReady }: RoomPeopleProps) => {
  const t = useT();
  return (
    <>
      <RoomRulesNote rules={rules} />
      {places.length > 1 && <RaceStandings label={t('race-lobby:standings.title')} places={places} />}
      {isReady && <RoomStart onAlone={startRace} />}
    </>
  );
};

export { RoomPeople };
