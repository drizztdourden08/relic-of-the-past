/* @layer bridge-wasm @kind types */
import type { WorldMapPicture, WorldMapSide } from '../world-map';

interface WorldMapSight { x: number; y: number; tall: number }

type WorldMapQuality = 'full' | 'calm' | 'still';

interface WorldMapFrame {
  sight: WorldMapSight;
  side: WorldMapSide;
  time: number;
  hidden: Uint8Array;
}

interface WorldMapEffectInput {
  gl: WebGL2RenderingContext;
  picture: WorldMapPicture;
  frame: WorldMapFrame;
  width: number;
  height: number;
}

type WorldMapEffect = (input: WorldMapEffectInput) => void;

interface WorldMapPainter {
  paint: (frame: WorldMapFrame) => void;
  resize: (width: number, height: number) => void;
  setEffect: (effect: WorldMapEffect | null) => void;
  dispose: () => void;
}

interface WorldMapPainterOptions {
  pictures: Readonly<Record<WorldMapSide, WorldMapPicture>>;
  quality: WorldMapQuality;
}

export type {
  WorldMapEffect, WorldMapEffectInput, WorldMapFrame, WorldMapPainter, WorldMapPainterOptions, WorldMapQuality, WorldMapSight,
};
