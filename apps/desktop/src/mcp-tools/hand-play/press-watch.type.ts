/* @layer renderer-app @kind types */
import type { DevCore } from '@rotp/game-core';
import type { ButtonPlay, HaltStop, Pad } from './hand-play.type';

type PressStop = 'screen-changed' | 'dialogue' | 'menu' | 'not-in-play' | 'time-limit' | 'core-stopped' | HaltStop;

type PressPhase = 'face' | 'press' | 'idle';

interface WatchLook {
  stop: PressStop | null;
  waited: number;
}

interface PressEnd {
  stop: PressStop | null;
  phase: PressPhase;
  ran: number;
}

interface PressOrder {
  core: DevCore;
  pad: Pad;
  play: ButtonPlay;
}

interface PressStep {
  phase: PressPhase;
  mask: number;
  frames: number;
}

export type { PressEnd, PressOrder, PressStep, PressStop, WatchLook };
