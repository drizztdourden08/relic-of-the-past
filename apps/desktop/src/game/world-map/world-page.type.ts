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
  isByNumber: boolean;
  landings: BirdLandings | null;
}

interface LandingAim {
  places: readonly { x: number; y: number }[];
  offered: readonly number[];
  landing: number;
  heading: readonly [number, number];
}

export type { LandingAim, WorldNumbersInput, WorldPage };
