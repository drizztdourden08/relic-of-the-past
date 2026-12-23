/* @layer renderer-app @kind types */
import type { DevCore, Point, TeleportReport } from '@rotp/game-core';
import type { HandExit, HandScreen } from '@rotp/navigation';

interface Pad {
  hold: (mask: number, frames: number) => Promise<boolean>;
}

type WalkStop =
  | 'arrived' | 'blocked' | 'no-path' | 'screen-changed' | 'dialogue' | 'not-in-play' | 'frame-limit' | 'core-stopped';

interface WalkOutcome {
  reason: WalkStop;
  frames: number;
  end: Point;
}

interface LiveScreen {
  report: TeleportReport;
  key: string;
  screen: HandScreen;
}

type MoveMethod = 'walked' | 'placed' | 'missed';

interface MoveOutcome {
  method: MoveMethod;
  walk: WalkOutcome;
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
  ButtonPlay, ExitVisit, LiveScreen, MoveMethod, MoveOutcome, Pad, WalkOutcome, WalkStop,
};
