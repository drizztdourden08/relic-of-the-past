/* @layer bridge-wasm @kind logic */
import {
  BEAM_FRAG, BLUR_FRAG, CAST_FRAG, COVER_FRAG, createPass, LAMPS_FRAG, LIVE_FRAG, pictureFrag, ROOM_FRAG, SEAM_FRAG, SHADE_HEIGHT_FRAG, SOFTEN_FRAG, SUN_FRAG, TINT_FRAG,
  TINT_VIEW_FRAG, WINDOWS_FRAG,
} from '../gl-passes';
import type { GlPass } from '../gl-passes';
import { NO_PASS } from './renderer.constants';
import type { Passes } from './passes.type';

const createPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer, hasAir: boolean): Passes | null => {
  const failed: string[] = [];
  const make = (frag: string): GlPass => {
    const pass = createPass(gl, quad, frag);
    if (!pass) failed.push(frag);
    return pass ?? NO_PASS;
  };
  const passes: Passes = {
    sun: make(SUN_FRAG), seam: make(SEAM_FRAG), soften: make(SOFTEN_FRAG), shade: make(SHADE_HEIGHT_FRAG), lamps: make(LAMPS_FRAG), tint: make(TINT_FRAG), tintView: make(TINT_VIEW_FRAG), cast: make(CAST_FRAG),
    small: make(pictureFrag('small')), blur: make(BLUR_FRAG), picture: make(pictureFrag('final')), room: make(ROOM_FRAG), cover: make(COVER_FRAG), live: make(LIVE_FRAG), beam: make(BEAM_FRAG), windows: make(WINDOWS_FRAG),
    lit: hasAir ? make(pictureFrag('light')) : null,
  };
  return failed.length === 0 ? passes : null;
};

export { createPasses };
