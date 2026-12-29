/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import type { Layer } from '../gl-passes';
import { castFacing } from './cast-facing';
import { CAST_REACH, CAST_SCALE } from './renderer.constants';
import type { LightFrame, Renderer, StandingCast, SunLight } from './renderer.type';

const reachOf = (cast: StandingCast, frame: LightFrame, sun: SunLight, target: Layer) => {
  const { view } = frame;
  const scale = target.width / view.width;
  const tall = (cast.foot - cast.top) * CAST_REACH / sun.flat[2] + 6;
  const x = cast.x - view.left, y = cast.foot - view.top;
  const left = x - cast.halfWidth - 6 - Math.max(0, sun.flat[0]) * tall;
  const right = x + cast.halfWidth + 6 + Math.max(0, -sun.flat[0]) * tall;
  const up = y - 48 - Math.max(0, sun.flat[1]) * tall;
  const down = y + 10 + Math.max(0, -sun.flat[1]) * tall;
  const from = Math.max(0, Math.floor(left * scale)), to = Math.min(target.width, Math.ceil(right * scale));
  const above = Math.max(0, Math.floor(up * scale)), below = Math.min(target.height, Math.ceil(down * scale));
  return to > from && below > above ? [from, above, to - from, below - above] as const : null;
};

const drawCasts = (renderer: Renderer, frame: LightFrame, sun: SunLight): void => {
  const { gl, scene, textures, layers, passes, mask, quality } = renderer;
  if (!scene) return;
  const { view, casts } = frame;
  const scale = CAST_SCALE[quality];
  const facing = castFacing(sun.flat);
  const target = fitLayer(gl, layers.casts, Math.round(view.width * scale), Math.round(view.height * scale));
  layers.casts = target;
  gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);
  for (const cast of casts) {
    const scissor = reachOf(cast, frame, sun, target);
    if (!scissor) continue;
    passes.cast.run({
      target, scissor, box: [0, 0, view.width, view.height],
      textures: { u_surface: textures.surface, u_mask: mask },
      vectors: {
        u_view: [view.left, view.top], u_size: [scene.width, scene.height], u_sun: sun.flat,
        u_foot: [cast.x, cast.foot, cast.ground, cast.halfWidth * 2], u_facing: facing,
      },
      uints: { u_cast: cast.number },
    });
  }
  gl.disable(gl.BLEND);
  gl.blendEquation(gl.FUNC_ADD);
};

export { drawCasts };
