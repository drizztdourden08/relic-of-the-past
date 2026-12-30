/* @layer bridge-wasm @kind types */
import type { GlPass } from '../../shadow-casting/gl-passes';

interface GrovePasses {
  air: GlPass;
  look: GlPass;
}

interface GroveNow {
  grove: number;
  gather: number;
  relic: number;
  gleam: number;
  night: number;
  colors: number;
}

interface GroveStep {
  passed: number;
  isGentle: boolean;
  hour: number | null;
}

type Shaft = readonly [x: number, y: number, halfWidth: number, strength: number, phase: number, pace: number, pull: number];

export type { GroveNow, GrovePasses, GroveStep, Shaft };
