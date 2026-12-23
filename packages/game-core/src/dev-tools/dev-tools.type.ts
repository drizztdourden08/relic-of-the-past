/* @layer bridge-wasm @kind types */
import type { GameScreenId } from '@rotp/game-data';
import type { EmscriptenModule } from '../types';

type DevCore = Pick<EmscriptenModule, 'ccall' | 'HEAPU8'>;

type Facing = 'up' | 'down' | 'left' | 'right';

type MemorySpace = 'ram' | 'save';

type RefusalReason = 'out-of-bounds' | 'wall' | 'pit' | 'deep-water' | 'ledge' | 'trigger-tile';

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

type ScreenTarget =
  | { kind: 'overworld'; screen: number; screenId: string | null }
  | { kind: 'room'; room: number; entrance: number | null; screenId: string | null };

type ScreenLookup = { target: ScreenTarget } | { nearMatches: readonly string[] };

interface TeleportRequest {
  screen: string;
  x?: number;
  y?: number;
  unit?: 'px' | 'tile';
  facing?: Facing;
  force?: boolean;
  reload?: boolean;
  layer?: 'upper' | 'lower';
  world?: 'light' | 'dark';
  /** Frames the core may run first to leave a load or a scroll that is under way. */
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

type FrontSubject =
  | { error: string; nearMatches?: readonly string[] }
  | { screen: string; spriteType: number | null; chestIndex: number | null; spawn: Point | null; label: string };

interface FrontSpot {
  report: TeleportReport;
  at: Point | null;
  facing: Facing;
  layer: 'upper' | 'lower';
}

interface DevGameState {
  screenId: string | null;
  screenName: string | null;
  gameId: GameScreenId;
  position: { world: Point; inArea: Point; tile: Point };
  facing: Facing;
  layer: 'upper' | 'lower';
  module: number;
  submodule: number;
  indoors: boolean;
  darkWorld: boolean;
  dialogueOpen: boolean;
  messageIndex: number;
  health: number;
  maxHealth: number;
  stage: number;
  playState: { code: number; advice: string };
}

export type {
  DevCore, DevGameState, Facing, FrontOutcome, FrontRequest, FrontSpot, FrontSubject, MemorySpace, Point, RefusalReason,
  ScreenLookup, ScreenTarget, TeleportOutcome, TeleportReport, TeleportRequest,
};
