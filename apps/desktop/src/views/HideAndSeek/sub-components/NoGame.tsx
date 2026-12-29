/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState, Icon } from '@drizztdourden08/tessera/primitives';
import { useOptionalGameSession } from '@app/hooks/useOptionalGameSession';
import { openWhenRunning } from '../behavior/open-when-running';
import { LobbyStart } from './LobbyStart';

const NoGame = () => {
  const t = useT();
  const session = useOptionalGameSession();
  if (session?.game.isRunning === true) return <LobbyStart />;
  const start = (): void => {
    openWhenRunning();
    session?.startGame();
  };
  return (
    <EmptyState
      message={t('hide-and-seek:open.no-game')}
      action={session === null ? undefined : <Button variant="primary" icon={<Icon name="play" />} onClick={start}>{t('profiles:game-controls.play')}</Button>}
    />
  );
};

export { NoGame };
