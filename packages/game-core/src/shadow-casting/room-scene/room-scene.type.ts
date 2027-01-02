/* @layer bridge-wasm @kind types */
import type { AddedLamp, RoomLight, RoomPaintedLight } from '@rotp/game-data';
import type { LightKind, RoomFix } from '../../shadow-casting-types';
import type { AreaTiles } from '../area-tiles';
import type { GroundBase, LevelCell, LightScene } from '../height-scene';

type PictureKind = 'wall' | 'standing' | 'floor';
type GroundKind = PictureKind | 'black';

interface ShownTiles {
  isBasin: Uint8Array;
  covered: Uint8Array;
  words: Uint16Array;
  pictures: string[];
  kinds: GroundKind[];
  isLower: Uint8Array;
}

interface FloorBorder {
  part: number;
  length: number;
}

interface TilePixel {
  x: number;
  y: number;
  color: readonly [red: number, green: number, blue: number];
}

interface GlassPixel {
  x: number;
  y: number;
  color: readonly [red: number, green: number, blue: number];
  share: number;
}

interface RoomFloor {
  pictures: readonly string[];
  isFloor: Uint8Array;
  colorsOf: (cell: number) => string[];
}

interface FloorColors {
  row: ReadonlySet<string>;
  near: ReadonlySet<string>;
}

type TileColors = (word: number) => TilePixel[];
type IsPixel = (x: number, y: number) => boolean;

interface FloorBeside {
  isFloor: IsPixel;
  isOpen: IsPixel;
}

interface StandingBase {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

type ColorAt = (x: number, y: number) => GlassPixel['color'];

interface RoomWork {
  realFire: boolean;
  correctsSprites: boolean;
  room: number;
  tiles: AreaTiles;
  shown: ShownTiles;
  kinds: readonly LightKind[];
  lights: readonly RoomLight[];
  added: readonly AddedLamp[];
  fix: RoomFix;
  painted: RoomPaintedLight | null;
}

interface CornerLook {
  across: number;
  down: number;
  away: number;
  share: number;
}

interface KeptPixel {
  height: number;
  normalX: number;
  normalY: number;
  faces: number | null;
}

interface Ledge {
  cell: number;
  low: number;
  high: number;
}

interface SeenFloor {
  level: number;
  steps: number;
}

interface RoomFloors {
  shown: (number | null)[];
  below: (number | null)[];
  isStair: boolean[];
  isRail: boolean[];
}
type Way = readonly [across: number, down: number];

interface RoomLevels {
  isStanding: Uint8Array;
  isWall: Uint8Array;
  tiles: LevelCell[];
  isRoof: Uint8Array;
  below: (number | null)[];
  ledges: readonly Ledge[];
  isBasin: Uint8Array;
  openings: number[][];
}

interface RoomScene {
  scene: LightScene;
  base: GroundBase;
}

type RoomSources = Pick<RoomWork, 'room' | 'kinds' | 'lights' | 'added' | 'fix' | 'painted' | 'realFire' | 'correctsSprites'>;

interface RoomEdit {
  project: null;
  tiles: AreaTiles;
  sources: RoomSources;
}

type RoomStep = () => RoomStep | RoomScene;

export type {
  ColorAt, CornerLook, FloorBeside, FloorBorder, FloorColors, GlassPixel, GroundKind, IsPixel, KeptPixel, Ledge, PictureKind,
  RoomEdit, RoomFloor, RoomFloors, RoomLevels, RoomScene, RoomSources, RoomStep, RoomWork, SeenFloor, ShownTiles, StandingBase, TileColors, TilePixel, Way,
};
