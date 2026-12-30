/* @layer renderer-lib @kind types */
import type { HudMenuData } from '@rotp/hud';
import type { MapSave } from '@rotp/game-data';
import type { BirdLandings, WorldMapSide } from '@rotp/game-core';
import type { HudWorldView } from '@app/compounds/HudWorldMap';

interface WorldPage { numbers: HudMenuData['numbers']; view: HudWorldView }

interface WorldNumbersInput {
  save: MapSave;
  here: WorldMapSide;
  side: WorldMapSide;
  zoom: number;
  hasCursor: boolean;
  landings: BirdLandings | null;
}

export type { WorldNumbersInput, WorldPage };
