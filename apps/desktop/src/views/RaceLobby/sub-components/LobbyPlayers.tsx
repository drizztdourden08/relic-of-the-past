/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { Text } from '@drizztdourden08/tessera/primitives';
import type { PlayersProps } from '../RaceLobby.type';
import { buildText } from '../behavior/build-text';
import { RemovePlayer } from './RemovePlayer';

const LobbyPlayers = ({ state, onRemove }: PlayersProps) => {
  const t = useT();
  const { members, memberId, isHost } = state;
  return (
    <ListItemList label={t('race-lobby:lobby.players')}>
      {members.filter(({ admission }) => admission !== 'removed').map((member) => (
        <ListItemRow
          key={member.id}
          name={member.displayName}
          meta={[...(member.id === memberId ? [t('race-lobby:lobby.you')] : []), ...(member.host ? [t('race-lobby:lobby.host')] : [])].join(', ') || undefined}
          columns={[
            { primary: t(member.ready ? 'race-lobby:state.ready' : 'race-lobby:state.waiting') },
            { primary: <Text variant="caption" tone="faint" mono>{buildText(member, t)}</Text>, align: 'end' },
          ]}
          action={isHost && member.id !== memberId ? <RemovePlayer member={member.id} onRemove={onRemove} /> : undefined}
          actionVisibility="always"
        />
      ))}
    </ListItemList>
  );
};

export { LobbyPlayers };
