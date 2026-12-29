/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useMapFacts } from '@app/game/map-view/useMapFacts';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import type { WorldMapSide } from '@rotp/game-core';
import { birdMarks } from './bird-marks';
import { placeNames } from './place-names';
import { storyMarks } from './story-marks';
import { useHeroPlace } from './useHeroPlace';
import { useWorldFacts } from './useWorldFacts';
import { worldSpot } from './world-spot';
import { FACING_TURN } from './world-lists.constants';
import type { WorldLists } from './world-lists.type';

const useWorldLists = (isWanted: boolean, asked?: WorldMapSide, landing: number | null = null): WorldLists | null => {
  const isOn = useHudSettingsStore((s) => s.hasOwnMaps) && isWanted;
  const facts = useWorldFacts(isOn);
  const save = useMapFacts(isOn)?.save ?? null;
  const hero = useHeroPlace(facts);
  const facing = useGameUIStore((s) => s.map.linkFacing);
  const isIndoors = useGameUIStore((s) => s.map.isIndoors);

  return useMemo(() => {
    if (!facts || !save) return null;
    const side = asked ?? hero?.side ?? 'light';
    const turn = isIndoors ? {} : { turn: FACING_TURN[facing] ?? 0 };
    const own = hero?.side === side ? [{ id: 'hero', kind: 'hero' as const, ...worldSpot(hero.x, hero.y), ...turn }] : [];
    const birds = facts.birdComes ? birdMarks(facts, side, landing) : [];
    return { side, marks: [...storyMarks(facts, side), ...birds, ...own], names: placeNames(save, side) };
  }, [asked, facing, facts, hero, isIndoors, landing, save]);
};

export { useWorldLists };
