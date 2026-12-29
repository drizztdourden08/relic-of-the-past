/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { Text } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import type { RacePlace } from '@rotp/race-lobby';
import type { RaceStandingsProps } from './RaceStandings.type';

const resultOf = ({ timeMs, done, total }: RacePlace): string => {
  if (timeMs !== null) return formatRunTime(timeMs);
  return done === null ? '' : `${done} / ${total ?? '?'}`;
};

const RaceStandings = ({ places, label, actionOf }: RaceStandingsProps) => {
  const t = useT();
  return (
    <ListItemList label={label}>
      {places.map((place) => (
        <ListItemRow
          key={place.member}
          lead={<Text mono numeric tone={place.place === null ? 'faint' : undefined}>{place.place ?? '-'}</Text>}
          name={place.name}
          meta={[...(place.isMe ? [t('race-lobby:lobby.you')] : []), ...(place.isHost ? [t('race-lobby:lobby.host')] : [])].join(', ') || undefined}
          columns={[
            { primary: t(`race-lobby:state.${place.state}`) },
            { primary: <Text mono numeric>{resultOf(place)}</Text>, align: 'end' },
          ]}
          action={actionOf?.(place)}
          actionVisibility="always"
        />
      ))}
    </ListItemList>
  );
};

export { RaceStandings };
