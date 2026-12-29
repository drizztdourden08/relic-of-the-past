/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState } from '@drizztdourden08/tessera/primitives';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { usePlayLobbyStore } from '@app/stores/play-lobby-store';
import type { NextGameProps } from '../HideAndSeek.type';
import { OpenTable } from './OpenTable';

const NextGame = ({ game }: NextGameProps) => {
  const t = useT();
  const { status, isHost } = usePlayLobbyStore();
  if (status === 'off') return <OpenTable />;
  if (game === null || !isHost) return <EmptyState message={t('hide-and-seek:lobby.wait')} />;
  return (
    <EmptyState
      message={t('hide-and-seek:over.end')}
      action={<Button variant="primary" onClick={() => hideAndSeek.open(game.rules)}>{t('hide-and-seek:lobby.again')}</Button>}
    />
  );
};

export { NextGame };
