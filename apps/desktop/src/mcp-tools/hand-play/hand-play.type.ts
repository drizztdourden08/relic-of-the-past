/* @layer renderer-app @kind types */
import type { DevCore, GridPos, Point, TeleportReport } from '@rotp/game-core';
import type { HandExit, HandScreen, SpotTest } from '@rotp/navigation';

interface Pad {
  hold: (mask: number, frames: number) => Promise<boolean>;
  isOutOfTime: () => boolean;
}

interface ItemPick {
  item: string;
  slot: number;
}

type WalkStop =
  | 'arrived' | 'nearest' | 'blocked' | 'no-path' | 'screen-changed' | 'dialogue' | 'menu' | 'not-in-play'
  | 'frame-limit' | 'time-limit' | 'core-stopped';

interface WalkAim {
  tile: GridPos;
  position: Point;
  covers: boolean;
}

interface WalkOutcome {
  reason: WalkStop;
  frames: number;
  end: Point;
  distance: number;
  heartsLost: number;
  misfit?: string | null;
  aim?: WalkAim;
}

interface StandProbe {
  firm: SpotTest;
  soft: SpotTest;
  refusalAt: (at: Point) => string | null;
}

interface LiveScreen {
  report: TeleportReport;
  key: string;
  screen: HandScreen;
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
  exit: HandExit;
}

interface ButtonPlay {
  direction: string | undefined;
  button: string;
  frames: number;
  idle: number;
}

export type {
  ButtonPlay, ExitVisit, FloorSpot, HaltStop, ItemPick, LiveScreen, MoveMethod, MoveOutcome, Pad, StandProbe, WalkAim, WalkOutcome,
  WalkStop,
};
