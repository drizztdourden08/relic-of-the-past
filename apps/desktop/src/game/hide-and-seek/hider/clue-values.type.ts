/* @layer bridge-wasm @kind types */
import type { ClueValues } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';

interface ClueFacts {
  pose: Pose;
  screenId: string | null;
}

type ClueReader = (facts: ClueFacts) => ClueValues;

export type { ClueFacts, ClueReader };
