/* @layer renderer-lib @kind types */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldMapSide } from '@rotp/game-core';

interface WorldPlaceName {
  id: string;
  name: string;
  x: number;
  y: number;
}

interface BirdMap {
  isAsked: boolean;
  choose: (landing: number | null) => boolean;
}

interface WorldWish {
  side?: WorldMapSide;
  landing?: number | null;
  takesBird?: boolean;
}

interface WorldLists {
  side: WorldMapSide;
  marks: readonly WorldMark[];
  names: readonly WorldPlaceName[];
  bird: BirdMap;
}

export type { BirdMap, WorldLists, WorldPlaceName, WorldWish };
