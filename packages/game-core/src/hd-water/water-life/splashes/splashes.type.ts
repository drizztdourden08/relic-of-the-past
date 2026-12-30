/* @layer bridge-wasm @kind types */
import type { TONES } from '../water-life.constants';

interface Dot {
  x: number;
  y: number;
  tone: keyof typeof TONES;
  isFront: boolean;
}

interface RingLook {
  grow: number;
  gaps: number;
  front: keyof typeof TONES;
  back: keyof typeof TONES;
}

export type { Dot, RingLook };
