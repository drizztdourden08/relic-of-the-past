/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { startRefusal } from '@rotp/play-modes';
import type { TableProps } from '../HideAndSeek.type';

const TableHint = ({ table, game, me }: TableProps) => {
  const t = useT();
  if (game.end !== null || game.round.kind !== 'waiting') return null;
  if (table.host !== me) return <Text tone="faint">{t('hide-and-seek:tool.wait', { name: table.host })}</Text>;
  return startRefusal(game) === 'too-few' ? <Text tone="faint">{t('hide-and-seek:tool.too-few')}</Text> : null;
};

export { TableHint };
