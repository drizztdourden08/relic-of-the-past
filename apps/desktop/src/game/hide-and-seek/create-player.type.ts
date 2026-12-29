/* @layer bridge-wasm @kind types */
import type { HideGame } from '@rotp/play-modes';

type RoundPart = 'hider' | 'seeker' | 'none';

interface RoundMoment {
  key: string;
  kind: HideGame['round']['kind'];
  part: RoundPart;
}

export type { RoundMoment, RoundPart };
