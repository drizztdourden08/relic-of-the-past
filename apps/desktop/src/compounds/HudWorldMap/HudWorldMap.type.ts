/* @layer renderer-hud @kind types */
import type { WaterEffect, WorldMapPicture, WorldMapQuality, WorldMapSide, WorldMapSight, WorldSignName } from '@rotp/game-core';

interface WorldPin { id: string; x: number; y: number; colour: string }

type WorldMarkKind = 'hero' | 'goal' | 'mirror' | 'bird';

interface WorldMark {
  id: string;
  kind: WorldMarkKind;
  x: number;
  y: number;
  number?: number;
  turn?: number;
  sign?: WorldSignName;
  isChosen?: boolean;
  isNext?: boolean;
}

interface PlacedMark { mark: WorldMark; left: number; top: number }

interface MarkPicture { image: CanvasImageSource; width: number; height: number }

type WorldMarkPictures = (mark: WorldMark, now: number) => MarkPicture | null;

interface HudWorldView {
  pictures: Readonly<Record<WorldMapSide, WorldMapPicture>>;
  side: WorldMapSide;
  hidden: Uint8Array;
  pins: readonly WorldPin[];
  marks: readonly WorldMark[];
  pictureOf?: WorldMarkPictures;
  sight: () => WorldMapSight;
  quality: WorldMapQuality;
  movesWater: boolean;
}

interface WorldWater {
  effect: WaterEffect;
  plainPicture: (picture: WorldMapPicture, time: number) => ImageData;
}

interface HudWorldMapProps { view: HudWorldView; width: number; height: number; pinSize: number }

export type {
  HudWorldMapProps, HudWorldView, MarkPicture, PlacedMark, WorldMark, WorldMarkKind, WorldMarkPictures, WorldPin, WorldWater,
};
