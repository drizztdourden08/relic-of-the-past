/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import type { TableProps } from '../HideAndSeek.type';

const Players = ({ table, game, me }: TableProps) => {
  const t = useT();
  const roleOf = (player: string): string => [
    ...(player === me ? [t('hide-and-seek:player.you')] : []),
    ...(player === table.host ? [t('hide-and-seek:player.host')] : []),
    ...(player === game.round.hider && game.end === null ? [t('hide-and-seek:player.hides')] : []),
  ].join(', ');
  return (
    <ListItemList label={t('hide-and-seek:players.title')}>
      {game.players.map(({ id, awaySince }) => (
        <ListItemRow
          key={id}
          name={id}
          meta={roleOf(id) || undefined}
          columns={[{ primary: t(awaySince === null ? 'hide-and-seek:player.here' : 'hide-and-seek:player.away'), align: 'end' }]}
        />
      ))}
    </ListItemList>
  );
};

export { Players };
