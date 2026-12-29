/* @layer renderer-lib @kind types */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldMapSide } from '@rotp/game-core';

interface WorldPlaceName {
  id: string;
  name: string;
  x: number;
  y: number;
}

interface WorldLists {
  side: WorldMapSide;
  marks: readonly WorldMark[];
  names: readonly WorldPlaceName[];
}

interface BirdMap {
  isAsked: boolean;
  choose: (landing: number | null) => boolean;
}

export type { BirdMap, WorldLists, WorldPlaceName };
