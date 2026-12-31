/* @layer bridge-wasm @kind types */
import type { LocationKey } from '../world/location-key';

interface ToldByLine {
  locations: readonly LocationKey[];
  as: 'name' | 'kind';
}

interface PlanHintLine {
  vanillaId: number;
  index: number;
  room?: number;
  tells?: ToldByLine;
}

interface HintMessageArm {
  vanillaId: number;
  messageId: number;
  room?: number;
  tells?: ToldByLine;
}

export type { HintMessageArm, PlanHintLine, ToldByLine };
