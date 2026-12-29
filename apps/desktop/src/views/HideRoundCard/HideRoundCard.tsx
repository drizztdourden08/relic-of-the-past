/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useHideStore } from '@app/stores/hide-store';
import { SceneBackdrop } from '@app/views/SceneBackdrop';
import { cardKind } from './behavior/card-kind';
import { LoadCard } from './sub-components/LoadCard';
import { ResultCard } from './sub-components/ResultCard';
import { WaitCard } from './sub-components/WaitCard';
import './HideRoundCard.css';

const HideRoundCard = () => {
  const store = useHideStore();
  const { me, game, problem } = store;
  const kind = cardKind(store);
  if (kind === null || me === null || game === null) return null;

  return (
    <Box className="hide-card">
      {kind !== 'result' && <SceneBackdrop className="hide-card__scene" />}
      <Box className="hide-card__veil" />
      {kind === 'load' && <LoadCard problem={problem} />}
      {kind === 'wait' && <WaitCard game={game} />}
      {kind === 'result' && <ResultCard game={game} me={me} />}
    </Box>
  );
};

export { HideRoundCard };
