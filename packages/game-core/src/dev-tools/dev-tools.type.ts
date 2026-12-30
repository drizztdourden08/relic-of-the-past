/* @layer bridge-wasm @kind types */
import type { GameScreenId } from '@rotp/game-data';
import type { EmscriptenModule } from '../types';

type DevCore = Pick<EmscriptenModule, 'ccall' | 'HEAPU8'>;

type Facing = 'up' | 'down' | 'left' | 'right';

type MemorySpace = 'ram' | 'save';

type MemoryWidth = 1 | 2;

interface MemoryCell {
  space: MemorySpace;
  address: number;
  width?: MemoryWidth;
}

type FrontRefusal = 'chest-hidden' | 'chest-opened' | 'chest-blocked';

type RefusalReason = 'out-of-bounds' | 'wall' | 'pit' | 'deep-water' | 'ledge' | 'trigger-tile' | FrontRefusal;

interface Named {
  id: string;
  name?: string;
}

interface Point {
  x: number;
  y: number;
}

interface TeleportReport {
  ok: boolean;
  code: number;
  advice: string;
  framesRun: number;
  world: Point;
  inArea: Point;
  suggestion: Point | null;
  reason: RefusalReason | null;
  layer: 'upper' | 'lower';
  facing: Facing;
  module: number;
  submodule: number;
  indoors: boolean;
  darkWorld: boolean;
  index: number;
  areaSize: { width: number; height: number };
  areaOrigin: Point;
}

interface Placement {
  at: Point | null;
  facing?: Facing;
  flags?: number;
}

interface RoomSecret {
  floor: 0 | 1;
  row: number;
  col: number;
  item: number;
}

interface RoomDoor {
  room: number;
  entrance: number;
}

type WorldName = 'light' | 'dark';

interface TargetNames {
  screenId: string | null;
  screenName: string | null;
}

interface OverworldTarget extends TargetNames {
  kind: 'overworld';
  screen: number;
  quarter: number | null;
}

interface RoomTarget extends TargetNames {
  kind: 'room';
  room: number;
  entrance: number | null;
}

type ScreenTarget = OverworldTarget | RoomTarget;

type ScreenLookup = { target: ScreenTarget } | { nearMatches: readonly string[]; error?: string };

interface TeleportRequest {
  screen: string;
  x?: number;
  y?: number;
  unit?: 'px' | 'tile' | 'world';
  facing?: Facing;
  force?: boolean;
  reload?: boolean;
  layer?: 'upper' | 'lower';
  world?: WorldName;
  waitFrames?: number;
}

interface TeleportOutcome {
  ok: boolean;
  error?: string;
  nearMatches?: readonly string[];
  target?: ScreenTarget;
  report?: TeleportReport;
}

interface FrontRequest {
  actor?: string;
  check?: string;
  screen?: string;
  reload?: boolean;
  waitFrames?: number;
}

interface FrontOutcome extends TeleportOutcome {
  anchor?: Point;
}

interface FrontSubjectFound {
  screen: string;
  spriteType: number | null;
  chestIndex: number | null;
  spawn: Point | null;
  label: string;
}

type FrontSubject =
  | { error: string; nearMatches?: readonly string[] }
  | FrontSubjectFound;

interface FrontSpot {
  report: TeleportReport;
  at: Point | null;
  facing: Facing;
  layer: 'upper' | 'lower';
}

interface BirdMap {
  selected: number;
  world: WorldName;
  selecting: boolean;
}

interface DevGameState {
  screenId: string | null;
  screenName: string | null;
  gameId: GameScreenId;
  area: number | null;
  placeNote: string | null;
  position: { world: Point; inArea: Point; inScreen: Point; tile: Point };
  facing: Facing;
  layer: 'upper' | 'lower';
  module: number;
  submodule: number;
  indoors: boolean;
  darkWorld: boolean;
  dialogueOpen: boolean;
  birdMap: BirdMap | null;
  messageIndex: number;
  health: number;
  maxHealth: number;
  stage: number;
  playState: { code: number; advice: string };
}

interface Whirlpool {
  at: Point;
  overworld: number;
}

export type {
  BirdMap, DevCore, DevGameState, Facing, FrontOutcome, FrontRefusal, FrontRequest, FrontSpot, FrontSubject, FrontSubjectFound,
  MemoryCell, MemorySpace, MemoryWidth, Named, OverworldTarget, Placement, Point, RefusalReason, RoomDoor, RoomSecret, RoomTarget, ScreenLookup,
  ScreenTarget, TeleportOutcome, TeleportReport, TeleportRequest, WorldName, Whirlpool,
};
