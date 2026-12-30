/* @layer renderer-lib @kind types */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldMapSide } from '@rotp/game-core';
import type { ScreenRecord } from '@rotp/game-data';

interface KnownScreen { screen: number; record: ScreenRecord }

interface WorldWish { side: WorldMapSide | null; landing: number | null }

interface WorldLists {
  here: WorldMapSide;
  side: WorldMapSide;
  marks: readonly WorldMark[];
  canCross: boolean;
}

export type { KnownScreen, WorldLists, WorldWish };
