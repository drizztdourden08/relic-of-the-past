/* @layer renderer-lib @kind logic */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldMapFacts, WorldMapSide } from '@rotp/game-core';
import { worldSpot } from './world-spot';

const storyMarks = ({ marks, mirror, swordGoal }: WorldMapFacts, side: WorldMapSide): WorldMark[] => {
  const goals = marks.flatMap(({ x, y, sign, number, isNext, side: markSide }, at): WorldMark[] => (markSide === side ? [{
    id: `goal-${at}`, kind: 'goal', sign, isNext, ...worldSpot(x, y), ...(number === null ? {} : { number }),
  }] : []));
  const back: WorldMark[] = mirror?.side === side ? [{ id: 'mirror', kind: 'mirror', ...worldSpot(mirror.x, mirror.y) }] : [];
  const sword: WorldMark[] = swordGoal?.side === side
    ? [{ id: 'sword-goal', kind: 'goal', sign: 'sword', ...worldSpot(swordGoal.x, swordGoal.y) }] : [];
  return [...goals, ...sword, ...back];
};

export { storyMarks };
