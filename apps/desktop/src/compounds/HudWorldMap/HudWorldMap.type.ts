/* @layer renderer-hud @kind types */
import type { WaterEffect, WorldMapPicture, WorldMapQuality, WorldMapSide, WorldMapSight, WorldSignName } from '@rotp/game-core';

interface WorldSpotPress { x: number; y: number }

interface WorldMoves {
  moveBy: (x: number, y: number) => void;
  steerBy: (x: number, y: number, start: WorldSpotPress) => void;
  dropCursor: () => void;
  zoomBy: (factor: number, at: WorldSpotPress) => void;
  press: (at: WorldSpotPress) => void;
}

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

interface WorldPlace { name: string; x: number; y: number; isSmall?: boolean }

interface PlacedLabel extends WorldPlace { half: number }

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
  moves?: WorldMoves;
  cursor?: WorldSpotPress | null;
  nameAt?: (spot: WorldSpotPress) => string | null;
  places?: readonly WorldPlace[];
}

interface WorldWater {
  effect: WaterEffect;
  plainPicture: (picture: WorldMapPicture, time: number) => ImageData;
}

interface HudWorldMapProps { view: HudWorldView; width: number; height: number; pinSize: number }

export type {
  HudWorldMapProps, HudWorldView, MarkPicture, PlacedLabel, PlacedMark, WorldMark, WorldMarkKind, WorldMarkPictures, WorldMoves,
  WorldPin, WorldPlace, WorldSpotPress, WorldWater,
};
