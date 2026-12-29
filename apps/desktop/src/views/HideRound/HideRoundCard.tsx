/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useHideStore } from '@app/stores/hide-store';
import { SceneBackdrop } from '@app/views/SceneBackdrop';
import { LoadCard } from './sub-components/LoadCard';
import { ResultCard } from './sub-components/ResultCard';
import { WaitCard } from './sub-components/WaitCard';
import './HideRound.css';

const HideRoundCard = () => {
  const { me, game, isIn, isLoading, problem } = useHideStore();
  if (me === null || game === null || !isIn || game.round.kind === 'waiting') return null;
  const isLoadShown = isLoading || problem !== null;
  const isWaiting = game.round.kind === 'hiding' && game.round.hider !== me;
  const isOver = game.round.kind === 'over';
  if (!isLoadShown && !isWaiting && !isOver) return null;

  return (
    <Box className="hide-card">
      {!isOver && <SceneBackdrop className="hide-card__scene" />}
      <Box className="hide-card__veil" />
      {isLoadShown && <LoadCard problem={problem} />}
      {!isLoadShown && isWaiting && <WaitCard game={game} me={me} />}
      {!isLoadShown && isOver && <ResultCard game={game} me={me} />}
    </Box>
  );
};

export { HideRoundCard };
