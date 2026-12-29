/* @layer shared-types @kind types */
import type { ObjectLamp, ShadowObject } from './shadow-object.type';
import type { MoodRule, ShadowMood } from './shadow-mood.type';

interface PlacedObject {
  id: string;
  object: string;
  x: number;
  y: number;
  isMirrored: boolean;
}

type TileRun = [row: number, from: number, to: number];

interface GroundLevel {
  level: number | null;
  runs: TileRun[];
}

interface ScreenShadowData {
  screenId: number;
  isFinished: boolean;
  levels: GroundLevel[];
  placed: PlacedObject[];
  ignored: string[];
  lamps: ObjectLamp[];
}

interface ShadowCastingProject {
  version: 2;
  strength: number;
  ground: number[];
  waterLevel: number;
  objects: ShadowObject[];
  moods: ShadowMood[];
  rules: MoodRule[];
  screens: Record<number, ScreenShadowData>;
}

export type { GroundLevel, PlacedObject, ScreenShadowData, ShadowCastingProject, TileRun };
