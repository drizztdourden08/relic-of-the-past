/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { Icon, Text } from '@drizztdourden08/tessera/primitives';
import { pointsRows } from './behavior/points-rows';
import type { PointsRow, RoundPointsProps } from './RoundPoints.type';

const RoundPoints = ({ game, me, ready }: RoundPointsProps) => {
  const t = useT();
  const rows = pointsRows(game);
  const metaOf = ({ player, isHider }: PointsRow): string | undefined => (
    [...(player === me ? [t('hide-and-seek:player.you')] : []), ...(isHider ? [t('hide-and-seek:player.hid')] : [])].join(', ') || undefined
  );
  const foundOf = ({ isHider, found }: PointsRow): string => {
    if (isHider) return '';
    return found ?? t('hide-and-seek:points.not-found');
  };
  return (
    <ListItemList
      label={t('hide-and-seek:points.title')}
      header={{
        main: t('hide-and-seek:points.player'),
        columns: [
          { label: t('hide-and-seek:points.found'), align: 'end' },
          { label: t('hide-and-seek:points.round'), align: 'end' },
          { label: t('hide-and-seek:points.all'), align: 'end' },
        ],
      }}
    >
      {rows.map((row) => (
        <ListItemRow
          key={row.player}
          lead={<Text mono numeric>{row.place}</Text>}
          name={row.player}
          meta={metaOf(row)}
          nameAction={ready.includes(row.player) ? <Icon name="check" /> : undefined}
          columns={[
            { primary: <Text mono numeric>{foundOf(row)}</Text>, align: 'end' },
            { primary: <Text mono numeric>{row.gained === null ? '' : `+${row.gained}`}</Text>, align: 'end' },
            { primary: <Text mono numeric>{row.points}</Text>, align: 'end' },
          ]}
        />
      ))}
    </ListItemList>
  );
};

export { RoundPoints };
