/* @layer renderer-components @kind logic */
import type { HideStore } from '@app/stores/hide-store';
import type { CardKind } from '../HideRoundCard.type';

const cardKind = ({ me, game, isIn, isLoading, problem }: HideStore): CardKind | null => {
  if (game === null || !isIn || game.round.kind === 'waiting') return null;
  if (isLoading || problem !== null) return 'load';
  if (game.round.kind === 'over') return 'result';
  return game.round.kind === 'hiding' && game.round.hider !== me ? 'wait' : null;
};

export { cardKind };
