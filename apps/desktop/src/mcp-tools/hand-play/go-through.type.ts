/* @layer renderer-app @kind types */
import type { DevCore } from '@rotp/game-core';
import type { HandExit, WalkDirection } from '@rotp/navigation';
import type { LiveScreen, Pad } from './hand-play.type';

type CrossStop = 'changed' | 'passed' | 'dialogue' | 'blocked' | 'frame-limit' | 'core-stopped';

interface CrossRequest {
  core: DevCore;
  pad: Pad;
  live: LiveScreen;
  exit: HandExit;
  walk: WalkDirection;
  limit: number;
}

interface CrossOutcome {
  reason: CrossStop;
  frames: number;
  transitions: number;
}

export type { CrossOutcome, CrossRequest, CrossStop };
