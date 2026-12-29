/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { racePlacesOf } from '@rotp/race-lobby';
import { RaceStandings } from '@app/compounds/RaceStandings';
import type { PlayersProps } from '../RaceLobby.type';
import { RemovePlayer } from './RemovePlayer';

const LobbyPlaces = ({ state, onRemove }: PlayersProps) => {
  const t = useT();
  const { members, standings, results, memberId, isHost, start } = state;
  const places = useMemo(() => racePlacesOf({ members, rows: standings, results: results?.rows ?? null, me: memberId }), [members, standings, results, memberId]);
  const label = t(results === null ? 'race-lobby:standings.title' : 'race-lobby:standings.results');
  const canRemove = isHost && results === null;

  return (
    <Stack gap="sm">
      <Text variant="overline" tone="faint">{label}</Text>
      <RaceStandings
        places={places}
        label={label}
        actionOf={canRemove ? ({ member, isMe }) => (isMe ? null : <RemovePlayer member={member} onRemove={onRemove} />) : undefined}
      />
      {results === null && start?.visibility === 'end' && <Text variant="caption" tone="faint">{t('race-lobby:standings.hidden')}</Text>}
    </Stack>
  );
};

export { LobbyPlaces };
