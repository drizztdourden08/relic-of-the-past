/* @layer bridge-wasm @kind types */
import type { Sway } from '../flame-sway';
import type { WindowPatch } from '../windows';
import type { ShownPlace } from './renderer.type';

interface LitPatch {
  part: ShownPlace;
  patch: WindowPatch;
  level: number;
  sway: Sway;
}

interface WindowPower {
  core: number;
  halo: number;
  glint: number;
}

export type { LitPatch, WindowPower };
