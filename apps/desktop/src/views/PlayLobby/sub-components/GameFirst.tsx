/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState, Icon } from '@drizztdourden08/tessera/primitives';
import { useOptionalGameSession } from '@app/hooks/useOptionalGameSession';
import { openWhenRunning } from '../behavior/open-when-running';
import type { GameFirstProps } from '../PlayLobby.type';

const GameFirst = ({ screen }: GameFirstProps) => {
  const t = useT();
  const session = useOptionalGameSession();
  const start = (): void => {
    openWhenRunning(screen);
    session?.startGame();
  };
  return (
    <EmptyState
      message={t('play-lobby:game-first')}
      action={session === null ? undefined : <Button variant="primary" icon={<Icon name="play" />} onClick={start}>{t('profiles:game-controls.play')}</Button>}
    />
  );
};

export { GameFirst };
