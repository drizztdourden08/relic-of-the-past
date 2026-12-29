/* @layer renderer-lib @kind logic */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { OutdoorPlace, WorldMapSide } from '@rotp/game-core';
import { worldSpot } from './world-spot';

const heroMarks = (hero: OutdoorPlace | null, side: WorldMapSide, turn: number | undefined): WorldMark[] => {
  if (hero?.side !== side) return [];
  return [{ id: 'hero', kind: 'hero', ...worldSpot(hero.x, hero.y), ...(turn === undefined ? {} : { turn }) }];
};

export { heroMarks };
