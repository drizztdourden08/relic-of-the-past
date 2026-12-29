/* @layer renderer-hud @kind types */
import type { WorldMapPicture, WorldMapQuality, WorldMapSide, WorldMapSight } from '@rotp/game-core';

interface WorldPin { id: string; x: number; y: number; colour: string }

interface HudWorldView {
  pictures: Readonly<Record<WorldMapSide, WorldMapPicture>>;
  side: WorldMapSide;
  hidden: Uint8Array;
  pins: readonly WorldPin[];
  sight: () => WorldMapSight;
  quality: WorldMapQuality;
}

interface HudWorldMapProps { view: HudWorldView; width: number; height: number; pinSize: number }

export type { HudWorldMapProps, HudWorldView, WorldPin };
