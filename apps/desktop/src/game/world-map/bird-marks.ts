/* @layer renderer-lib @kind logic */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldMapFacts, WorldMapSide } from '@rotp/game-core';
import { worldSpot } from './world-spot';

const birdMarks = ({ birdPlaces, birdSides }: WorldMapFacts, side: WorldMapSide, chosen: number | null): WorldMark[] =>
  (birdSides.includes(side) ? birdPlaces : []).map(({ x, y }, at) => ({
    id: `bird-${at + 1}`, kind: 'bird', number: at + 1, isChosen: chosen === at + 1, ...worldSpot(x, y),
  }));

export { birdMarks };
