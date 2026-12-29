/* @layer renderer-lib @kind types */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldMapSide } from '@rotp/game-core';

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
  bird: BirdMap;
}

export type { BirdMap, WorldLists, WorldWish };
