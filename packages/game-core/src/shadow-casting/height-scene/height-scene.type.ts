/* @layer bridge-wasm @kind types */
import type { GroundLevels } from '@rotp/game-data';
import type { ScreenShadowData, ShadowObject, ShadowPart } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import type { LightSpot, SceneWindows } from '../windows';
import type { SceneLamp } from './scene-lamp.type';
import type { ScenePiece } from './scene-piece.type';

type LevelCell = number | null | 'cliff' | 'eased';

interface SeenLevel {
  level: number;
  steps: number;
  across: number;
  down: number;
}

interface StairCells {
  isStair: (cell: number) => boolean;
  isPost: (cell: number) => boolean;
}

interface CliffSides {
  low: Float32Array;
  high: Float32Array;
}

interface CliffFaces {
  levels: Float32Array;
  lows: Float32Array;
  highs: Float32Array;
  pixels: Int32Array;
}

interface BrowRules {
  width: number;
  cliffs: readonly number[];
  isBrow: Uint8Array;
  wanted: Float32Array;
  reach: number;
  isOwn: boolean;
}

interface WallInk {
  width: number;
  entries: Uint8Array;
  isGround: ArrayLike<number>;
  cliffs: number[];
}

type FaceLooks = (at: number) => readonly [across: number, down: number];

type NearestSearch = () => Nearest | null;

interface NearestRules {
  width: number;
  sideways: number;
  fits: (ground: number, face: number) => boolean;
}

interface Nearest {
  across: Int16Array;
  down: Int16Array;
  far: Float32Array;
}

type AreaSize = Pick<AreaPixels, 'cols' | 'rows' | 'width' | 'height'>;

interface SceneWindow {
  x: number;
  y: number;
  faces: readonly [across: number, down: number];
  foot: number;
  halfWidth: number;
  doorway: number;
  hasGlass: boolean;
  gain: number;
  color: readonly [red: number, green: number, blue: number];
  share: number;
}

interface LampPicture {
  left: number;
  top: number;
  width: number;
  height: number;
  data: Uint8Array;
}

interface SceneHalves {
  surface: Uint16Array;
  plan: Uint16Array;
}

interface LightScene {
  pieces?: readonly ScenePiece[];
  halves?: SceneHalves | null;
  width: number;
  height: number;
  surface: Float32Array;
  plan: Float32Array;
  marks: Uint8Array;
  tint: Uint8Array | null;
  lamps: SceneLamp[];
  highest: number;
  land: Uint8ClampedArray | null;
  panes: SceneWindows | null;
  windows: readonly SceneWindow[];
  glass: Uint8Array | null;
  added: Uint8Array | null;
  lift: number;
}

interface DeckSpan {
  from: number;
  to: number;
}

interface SceneDraft {
  width: number;
  height: number;
  rise: Float32Array;
  footing: Float32Array;
  normalX: Float32Array;
  normalY: Float32Array;
  plan: Float32Array;
  hangFrom: Float32Array;
  hangTo: Float32Array;
  hangLeaves: Uint8Array;
  hangAbove: Float32Array;
  leaves: Uint8Array;
  planLeaves: Uint8Array;
  tint: Uint8Array | null;
  glow: Uint8Array;
  feet: Uint8Array;
  sky: Uint8Array;
  water: Uint8Array;
}

interface ObjectWork {
  draft: SceneDraft;
  objects: FoundObject[];
  ground: ReadonlySet<number>;
  done: number;
}

type BaseStep = () => BaseStep | GroundBase;

type SceneStep = () => SceneStep | LightScene;

interface DrawnObjects {
  draft: SceneDraft;
  lamps: SceneLamp[];
  spots: LightSpot[];
}

type LaidGround = Pick<GroundBase, 'heights' | 'normalX' | 'normalY'>;

interface GroundBase {
  tiles: LevelCell[];
  heights: Float32Array;
  plan: Float32Array;
  faces: Float32Array | null;
  normalX: Float32Array;
  normalY: Float32Array;
}

type ObjectTint = readonly [red: number, green: number, blue: number];

type GroundScreen = ScreenShadowData & { grid?: GroundLevels };

interface BuiltFrom {
  isRimmed?: boolean;
  objects: readonly FoundObject[];
  base: GroundBase;
  lamps: readonly SceneLamp[];
}

interface PartPlace {
  tint: ObjectTint;
  part: ShadowPart;
  x: number;
  y: number;
  covers: (x: number, y: number) => boolean;
}

interface PixelBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface PartColumn {
  x: number;
  top: number;
  bottom: number;
}

interface ColumnProfile {
  back: number;
  depth: number;
  heightAt: (row: number) => number;
}

interface TierEdge {
  far: number;
  normalX: number;
  normalY: number;
}

interface SteppedPoint {
  height: number;
  normalX: number;
  normalY: number;
}

interface SurfacePoint {
  x: number;
  y: number;
  rise: number;
  footing: number;
  normalX: number;
  normalY: number;
}

type ObjectSize = Pick<ShadowObject, 'cols' | 'rows'>;

type LaidLip = Pick<GroundBase, 'heights' | 'normalX' | 'normalY'> & { faces: Float32Array };

export type {
  BuiltFrom,
  AreaSize, BaseStep, BrowRules, CliffFaces, CliffSides, ColumnProfile, DeckSpan, DrawnObjects, FaceLooks, GroundBase, GroundScreen, LaidGround, LaidLip, LevelCell, LampPicture, LightScene, Nearest, NearestRules, NearestSearch, ObjectSize, ObjectTint, ObjectWork, PartColumn, PartPlace, PixelBox, SceneDraft, SceneHalves,
  SceneWindow, SceneStep, SeenLevel, StairCells, SteppedPoint, SurfacePoint, TierEdge, WallInk,
};
