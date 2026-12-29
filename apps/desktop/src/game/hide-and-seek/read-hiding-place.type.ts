/* @layer bridge-wasm @kind types */
import type { HidingPlace } from '@rotp/play-modes';

interface ReadPlace {
  spot: HidingPlace;
  screenId: string | null;
  hasWay: boolean;
}

export type { ReadPlace };
