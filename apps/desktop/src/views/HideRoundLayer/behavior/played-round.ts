/* @layer renderer-components @kind logic */
import type { HideStore } from '@app/stores/hide-store';
import type { PlayedRound } from '../HideRoundLayer.type';

const playedRound = ({ me, game, isIn, isLoading }: HideStore): PlayedRound | null => {
  if (me === null || game === null || !isIn || isLoading) return null;
  const isHider = game.round.hider === me;
  const isShown = game.round.kind === 'seeking' || (isHider && game.round.kind === 'hiding');
  return isShown ? { me, game, isHider } : null;
};

export { playedRound };
