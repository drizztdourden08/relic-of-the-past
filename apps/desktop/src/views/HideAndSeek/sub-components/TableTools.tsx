/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Flex } from '@drizztdourden08/tessera/primitives';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { useHideLobbyStore } from '@app/stores/hide-lobby-store';
import type { TableViewProps } from '../HideAndSeek.type';
import { HostTools } from './HostTools';
import { TableHint } from './TableHint';

const TableTools = ({ isIn, ...props }: TableViewProps) => {
  const t = useT();
  const isInLobby = useHideLobbyStore(({ status }) => status !== 'off');
  const { table, game, me } = props;
  if (!isIn) return <Button variant="primary" onClick={() => hideAndSeek.ask('join')}>{t('hide-and-seek:tool.join')}</Button>;
  return (
    <Flex gap="sm" align="center" wrap>
      {table.host === me && <HostTools game={game} />}
      {!isInLobby && <Button variant="ghost" onClick={() => hideAndSeek.ask('leave')}>{t('hide-and-seek:tool.leave')}</Button>}
      <TableHint {...props} />
    </Flex>
  );
};

export { TableTools };
