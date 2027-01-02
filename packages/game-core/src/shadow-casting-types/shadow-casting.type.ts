/* @layer shared-types @kind types */
import type { EntityLights } from '../entity-light-types';
import type { DayCycles } from './day-cycle.type';
import type { LightKind } from './light-kind.type';
import type { ObjectLamp, ShadowObject } from './shadow-object.type';
import type { RoomSettings } from './room-setting.type';
import type { MoodRule, ShadowMood } from './shadow-mood.type';

interface PlacedObject {
  id: string;
  object: string;
  x: number;
  y: number;
  isMirrored: boolean;
}

type TileRun = [row: number, from: number, to: number];

type LevelValue = number | null | 'sky';

interface GroundLevel {
  level: LevelValue;
  runs: TileRun[];
}

interface CellBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface StairBox extends CellBox {
  top: number;
  bottom: number;
}

interface ScreenShadowData {
  stairs?: StairBox[];
  bridges?: CellBox[];
  doorways?: CellBox[];
  screenId: number;
  isFinished: boolean;
  ground?: number[];
  levels: GroundLevel[];
  placed: PlacedObject[];
  ignored: string[];
  lamps: ObjectLamp[];
}

interface ShadowCastingProject {
  version: 2;
  strength: number;
  mistStrength: number;
  ground: number[];
  skyColors: number[];
  waterLevel: number;
  objects: ShadowObject[];
  moods: ShadowMood[];
  rules: MoodRule[];
  cycles: DayCycles;
  lights: LightKind[];
  entities: EntityLights;
  screens: Record<number, ScreenShadowData>;
  rooms: RoomSettings;
}

export type { CellBox, GroundLevel, LevelValue, PlacedObject, ScreenShadowData, ShadowCastingProject, StairBox, TileRun };
