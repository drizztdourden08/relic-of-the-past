/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { birdMarks } from './bird-marks';
import { heroMarks } from './hero-marks';
import { storyMarks } from './story-marks';
import { useHeroPlace } from './useHeroPlace';
import { useWorldFacts } from './useWorldFacts';
import { FACING_TURN } from './world-lists.constants';
import type { WorldLists, WorldWish } from './world-lists.type';

const useWorldLists = (isWanted: boolean, { side: asked, landing }: WorldWish): WorldLists | null => {
  const facts = useWorldFacts(isWanted);
  const hero = useHeroPlace(facts);
  const turn = useGameUIStore((s) => (s.map.isIndoors ? undefined : FACING_TURN[s.map.linkFacing]));
  const here = hero?.side ?? 'light';
  const side = asked ?? here;

  return useMemo(() => {
    if (!facts) return null;
    const birds = facts.birdComes || landing !== null ? birdMarks(facts, side, landing) : [];
    return { here, side, marks: [...storyMarks(facts, side), ...birds, ...heroMarks(hero, side, turn)], canCross: facts.birdSides.length > 1 };
  }, [facts, here, hero, landing, side, turn]);
};

export { useWorldLists };
