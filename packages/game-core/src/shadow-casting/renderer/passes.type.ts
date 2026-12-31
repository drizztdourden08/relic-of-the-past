/* @layer bridge-wasm @kind types */
import type { GlPass } from '../gl-passes';

type Passes = {
  sun: GlPass;
  seam: GlPass;
  soften: GlPass;
  shade: GlPass;
  lamps: GlPass;
  cast: GlPass;
  small: GlPass;
  blur: GlPass;
  picture: GlPass;
  room: GlPass;
  cover: GlPass;
  live: GlPass;
  beam: GlPass;
  lit: GlPass | null;
  tint: GlPass;
  tintView: GlPass;
  windows: GlPass;
};

export type { Passes };
