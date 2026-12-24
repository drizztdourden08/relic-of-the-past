/* @layer shared-game @kind logic */
import { normalPlayOpens } from './normal-play-opens';
import type { CheckId } from '@rotp/game-data';

const normalPlayNeeds = (played: readonly CheckId[], goals: readonly CheckId[]): readonly CheckId[] => {
  if (!normalPlayOpens(played, goals)) return [];
  return [...played].reverse().reduce<readonly CheckId[]>((kept, id) => {
    const rest = kept.filter((other) => other !== id);
    return normalPlayOpens(rest, goals) ? rest : kept;
  }, played);
};

export { normalPlayNeeds };
