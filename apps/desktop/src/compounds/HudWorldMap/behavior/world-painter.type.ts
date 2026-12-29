/* @layer renderer-hud @kind types */
import type { RefObject } from 'react';
import type { WorldMapSight } from '@rotp/game-core';
import type { WorldMarkPictures, WorldSpotPress } from '../HudWorldMap.type';

interface WorldSurfaces {
  land: RefObject<HTMLCanvasElement | null>;
  signs: RefObject<HTMLCanvasElement | null>;
  hover: RefObject<WorldSpotPress | null>;
}

interface MarkBoard { width: number; height: number; sight: WorldMapSight; size: number }

interface MarkBrush { size: number; now: number; pictureOf?: WorldMarkPictures }

interface GlowBrush { size: number; now: number; isStill: boolean }

interface PointBrush { left: number; top: number; size: number }

export type { GlowBrush, MarkBoard, MarkBrush, PointBrush, WorldSurfaces };
