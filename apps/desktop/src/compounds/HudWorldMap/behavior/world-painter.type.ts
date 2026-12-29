/* @layer renderer-hud @kind types */
import type { RefObject } from 'react';
import type { WorldMapSight } from '@rotp/game-core';
import type { HudWorldView, PlacedMark, WorldMarkPictures, WorldPin, WorldSpotPress } from '../HudWorldMap.type';

interface WorldSurfaces {
  land: RefObject<HTMLCanvasElement | null>;
  signs: RefObject<HTMLCanvasElement | null>;
  hover: RefObject<WorldSpotPress | null>;
}

interface MarkBoard { width: number; height: number; sight: WorldMapSight; size: number; scale?: number }

interface MarkBrush { size: number; now: number; pictureOf?: WorldMarkPictures }

interface GlowBrush { size: number; now: number; isStill: boolean }

interface PointBrush { left: number; top: number; size: number }

interface ScreenBox { left: number; top: number; right: number; bottom: number }

interface LabelBoard {
  placed: readonly PlacedMark[];
  pins: readonly WorldPin[];
  size: number;
  pin: number;
  tall: number;
  most: number;
  sight: WorldMapSight;
  scale: number;
  widthOf: (name: string) => number;
}

interface CursorLabel { name: string; tall: number; at: number; line: number; box: ScreenBox }

interface CursorPoint { point: PointBrush; hasRing: boolean; label: CursorLabel | null }

interface NameMoment { sight: WorldMapSight; pin: number; told: CursorLabel | null }

type NameLayer = (ctx: CanvasRenderingContext2D, view: HudWorldView, moment: NameMoment) => void;

interface SignMoment { sight: WorldMapSight; now: number; hover: WorldSpotPress | null; paintNames: NameLayer }

export type {
  CursorLabel, CursorPoint, GlowBrush, LabelBoard, MarkBoard, MarkBrush, NameLayer, NameMoment, PointBrush, ScreenBox, SignMoment, WorldSurfaces,
};
