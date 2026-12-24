/* @layer renderer-app @kind types */
import type { WalkDirection } from '@rotp/navigation';
import type { ExitVisit, HaltStop } from './hand-play.type';

type CrossStop =
  | 'changed' | 'passed' | 'dialogue' | 'menu' | 'blocked' | 'frame-limit' | 'time-limit' | 'core-stopped' | 'not-in-play'
  | HaltStop;

interface CrossRequest extends ExitVisit {
  walk: WalkDirection;
  limit: number;
}

interface CrossOutcome {
  reason: CrossStop;
  frames: number;
  transitions: number;
}

interface CrossRun {
  frames: number;
  transitions: number;
  still: number;
}

export type { CrossOutcome, CrossRequest, CrossRun, CrossStop };
