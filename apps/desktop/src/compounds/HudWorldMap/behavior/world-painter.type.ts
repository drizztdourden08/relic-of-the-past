/* @layer renderer-hud @kind types */
import type { RefObject } from 'react';
import type { WorldMapSight } from '@rotp/game-core';
import type { WorldMarkPictures } from '../HudWorldMap.type';

interface WorldCanvases { land: RefObject<HTMLCanvasElement | null>; signs: RefObject<HTMLCanvasElement | null> }

interface MarkBoard { width: number; height: number; sight: WorldMapSight; size: number }

interface MarkBrush { size: number; now: number; pictureOf?: WorldMarkPictures }

export type { MarkBoard, MarkBrush, WorldCanvases };
