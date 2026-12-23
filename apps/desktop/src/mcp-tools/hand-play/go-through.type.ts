/* @layer renderer-app @kind types */
import type { WalkDirection } from '@rotp/navigation';
import type { ExitVisit } from './hand-play.type';

type CrossStop =
  | 'changed' | 'passed' | 'dialogue' | 'menu' | 'blocked' | 'frame-limit' | 'core-stopped' | 'still-loading' | 'link-dead'
  | 'not-in-play';

interface CrossRequest extends ExitVisit {
  walk: WalkDirection;
  limit: number;
}

interface CrossOutcome {
  reason: CrossStop;
  frames: number;
  transitions: number;
}

export type { CrossOutcome, CrossRequest, CrossStop };
