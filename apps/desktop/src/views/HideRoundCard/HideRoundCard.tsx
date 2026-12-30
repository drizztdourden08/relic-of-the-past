/* @layer renderer-components @kind component */
import { useHideStore } from '@app/stores/hide-store';
import { GameCover } from '@app/views/GameCover';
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
    <GameCover hasScene={kind !== 'result'}>
      {kind === 'load' && <LoadCard problem={problem} />}
      {kind === 'wait' && <WaitCard game={game} />}
      {kind === 'result' && <ResultCard game={game} me={me} />}
    </GameCover>
  );
};

export { HideRoundCard };
