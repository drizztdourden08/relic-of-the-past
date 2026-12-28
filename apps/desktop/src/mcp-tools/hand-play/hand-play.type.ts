/* @layer renderer-app @kind types */
import type { DevCore, GridPos, LiveSprite, LiveTiles, Point, TeleportReport } from '@rotp/game-core';
import type { HandExit, HandScreen, NodeTest, ObstacleFinder, RoomFacts, WalkGround } from '@rotp/navigation';

interface Pad {
  hold: (mask: number, frames: number) => Promise<boolean>;
  isOutOfTime: () => boolean;
}

interface ItemPick {
  item: string;
  slot: number;
}

type EndingStop = 'screen-changed' | 'dialogue' | 'menu' | 'not-in-play' | 'time-limit' | 'core-stopped';

type WalkStop = 'arrived' | 'nearest' | 'blocked' | 'no-path' | 'frame-limit' | 'held' | EndingStop;

interface WalkAim {
  screenId: string | null;
  tile: GridPos;
  position: Point;
  floor: 'upper' | 'lower';
  covers: boolean;
}

interface WalkOutcome {
  reason: WalkStop;
  frames: number;
  end: Point;
  floor: 'upper' | 'lower';
  distance: number;
  heartsLost: number;
  misfit?: string | null;
  by?: string | null;
  aim?: WalkAim;
}

interface StandProbe {
  refusalAt: (at: Point) => string | null;
}

interface LiveQuarter {
  screenId: string | null;
  screen: HandScreen;
  tiles: LiveTiles | null;
}

interface LiveScreen {
  report: TeleportReport;
  key: string;
  start: GridPos;
  screen: HandScreen;
  quarters: readonly LiveQuarter[];
  ground: WalkGround;
  room: RoomFacts | null;
  obstacles: ObstacleFinder;
  isBarred: NodeTest;
  probe: StandProbe;
}

interface FloorSpot {
  tile: GridPos;
  position: Point;
  floor: 'upper' | 'lower';
}

type HaltStop = 'still-loading' | 'link-dead';

type MoveMethod = 'walked' | 'placed' | 'missed';

interface MoveOutcome {
  method: MoveMethod;
  walk: WalkOutcome;
  end: Point;
  placeRefusal?: string;
}

interface ExitVisit {
  core: DevCore;
  pad: Pad;
  live: LiveScreen;
  quarter: LiveQuarter;
  exit: HandExit;
}

interface ButtonPlay {
  direction: string | undefined;
  button: string;
  frames: number;
  idle: number;
}

interface KillRounds {
  before: LiveSprite[];
  settled: number;
}

export type {
  KillRounds,
  ButtonPlay, EndingStop, ExitVisit, FloorSpot, HaltStop, ItemPick, LiveQuarter, LiveScreen, MoveMethod, MoveOutcome, Pad,
  StandProbe, WalkAim, WalkOutcome, WalkStop,
};
