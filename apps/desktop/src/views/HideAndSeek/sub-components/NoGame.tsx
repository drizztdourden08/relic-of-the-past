/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState, Icon } from '@drizztdourden08/tessera/primitives';
import { localTogether } from '@app/game/together';
import { useOptionalGameSession } from '@app/hooks/useOptionalGameSession';
import { openWhenJoined } from '../behavior/open-when-joined';

const NoGame = () => {
  const t = useT();
  const session = useOptionalGameSession();
  if (!localTogether.isOffered()) return <EmptyState message={t('hide-and-seek:open.no-link')} />;
  const start = (): void => {
    openWhenJoined();
    session?.startGame();
  };
  const isStartable = session !== null && !session.game.isRunning;
  return (
    <EmptyState
      message={t('hide-and-seek:open.no-game')}
      action={isStartable ? <Button variant="primary" icon={<Icon name="play" />} onClick={start}>{t('profiles:game-controls.play')}</Button> : undefined}
    />
  );
};

export { NoGame };
