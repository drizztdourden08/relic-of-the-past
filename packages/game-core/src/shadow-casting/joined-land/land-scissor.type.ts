/* @layer bridge-wasm @kind types */
import type { Rect } from './joined-land.type';

interface LandOnScreen {
  land: Rect;
  seen: Rect;
  target: { width: number; height: number };
  isFlipped: boolean;
}

export type { LandOnScreen };
