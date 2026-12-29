/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { startRefusal } from '@rotp/play-modes';
import { hideAndSeek } from '@app/game/hide-and-seek';
import type { TableViewProps } from '../HideAndSeek.type';

const TableTools = ({ table, game, me, isIn }: TableViewProps) => {
  const t = useT();
  const isHost = table.host === me;
  const refusal = startRefusal(game);
  if (!isIn) return <Button variant="primary" onClick={() => hideAndSeek.ask('join')}>{t('hide-and-seek:tool.join')}</Button>;
  return (
    <Flex gap="sm" align="center" wrap>
      {isHost && game.round.kind === 'waiting' && (
        <Button variant="primary" disabled={refusal !== null} onClick={() => hideAndSeek.ask('start')}>{t('hide-and-seek:tool.start')}</Button>
      )}
      {isHost && game.end === null && game.round.kind !== 'waiting' && (
        <Button onClick={() => hideAndSeek.ask('stop')}>{t('hide-and-seek:tool.stop')}</Button>
      )}
      <Button variant="ghost" onClick={() => hideAndSeek.ask('leave')}>{t('hide-and-seek:tool.leave')}</Button>
      {isHost && refusal === 'too-few' && <Text tone="faint">{t('hide-and-seek:tool.too-few')}</Text>}
      {!isHost && game.round.kind === 'waiting' && <Text tone="faint">{t('hide-and-seek:tool.wait', { name: table.host })}</Text>}
    </Flex>
  );
};

export { TableTools };
