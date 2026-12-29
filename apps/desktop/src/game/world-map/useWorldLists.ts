/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { birdMarks } from './bird-marks';
import { heroMarks } from './hero-marks';
import { storyMarks } from './story-marks';
import { useBirdMap } from './useBirdMap';
import { useHeroPlace } from './useHeroPlace';
import { useWorldFacts } from './useWorldFacts';
import { FACING_TURN } from './world-lists.constants';
import type { WorldLists, WorldWish } from './world-lists.type';

const useWorldLists = (isWanted: boolean, { side: asked, landing = null, takesBird = false }: WorldWish = {}): WorldLists | null => {
  const isOn = useHudSettingsStore((s) => s.hasOwnMaps) && isWanted;
  const facts = useWorldFacts(isOn);
  const hero = useHeroPlace(facts);
  const turn = useGameUIStore((s) => (s.map.isIndoors ? undefined : FACING_TURN[s.map.linkFacing]));
  const bird = useBirdMap(takesBird);
  const side = asked ?? hero?.side ?? 'light';

  return useMemo(() => {
    if (!facts) return null;
    const birds = facts.birdComes ? birdMarks(facts, side, landing) : [];
    return { side, marks: [...storyMarks(facts, side), ...birds, ...heroMarks(hero, side, turn)], bird };
  }, [bird, facts, hero, landing, side, turn]);
};

export { useWorldLists };
