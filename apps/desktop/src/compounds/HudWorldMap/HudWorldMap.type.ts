/* @layer renderer-hud @kind types */
import type { WaterEffect, WorldMapPicture, WorldMapQuality, WorldMapSide, WorldMapSight } from '@rotp/game-core';

interface WorldPin { id: string; x: number; y: number; colour: string }

interface HudWorldView {
  pictures: Readonly<Record<WorldMapSide, WorldMapPicture>>;
  side: WorldMapSide;
  hidden: Uint8Array;
  pins: readonly WorldPin[];
  sight: () => WorldMapSight;
  quality: WorldMapQuality;
  movesWater: boolean;
}

interface WorldWater {
  effect: WaterEffect;
  plainPicture: (picture: WorldMapPicture, time: number) => ImageData;
}

interface HudWorldMapProps { view: HudWorldView; width: number; height: number; pinSize: number }

export type { HudWorldMapProps, HudWorldView, WorldPin, WorldWater };
