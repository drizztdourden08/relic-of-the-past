/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { startRefusal } from '@rotp/play-modes';
import type { HideGame } from '@rotp/play-modes';
import { hideAndSeek } from '@app/game/hide-and-seek';

const HostTools = ({ game }: { game: HideGame }) => {
  const t = useT();
  if (game.end !== null) return null;
  if (game.round.kind !== 'waiting') return <Button onClick={() => hideAndSeek.ask('stop')}>{t('hide-and-seek:tool.stop')}</Button>;
  return (
    <Button variant="primary" disabled={startRefusal(game) !== null} onClick={() => hideAndSeek.ask('start')}>{t('hide-and-seek:tool.start')}</Button>
  );
};

export { HostTools };
