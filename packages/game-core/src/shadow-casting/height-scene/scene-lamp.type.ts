/* @layer bridge-wasm @kind types */
import type { WindowHours } from '../windows';

interface SceneLamp {
  x: number;
  y: number;
  height: number;
  radius: number;
  strength: number;
  color: string;
  at?: readonly [x: number, y: number];
  isWindow?: boolean;
  isDoor?: boolean;
  isFire?: boolean;
  coals?: string;
  top?: number;
  hours?: WindowHours;
}

export type { SceneLamp };
