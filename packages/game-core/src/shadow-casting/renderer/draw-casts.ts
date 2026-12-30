/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import type { Layer } from '../gl-passes';
import { castFacing } from './cast-facing';
import { CAST_REACH, CAST_SCALE } from './renderer.constants';
import type { LightFrame, LightOfCast, LitPlace, CastLight, Renderer, ShownPlace, StandingCast } from './renderer.type';

const reachOf = (cast: StandingCast, view: LitPlace & { width: number }, flat: CastLight['flat'], target: Layer) => {
  const scale = target.width / view.width;
  const tall = (cast.foot - cast.top) * CAST_REACH / flat[2] + 6;
  const x = cast.x - view.left, y = cast.foot - view.top;
  const left = x - cast.halfWidth - 6 - Math.max(0, flat[0]) * tall;
  const right = x + cast.halfWidth + 6 + Math.max(0, -flat[0]) * tall;
  const up = y - 48 - Math.max(0, flat[1]) * tall;
  const down = y + 10 + Math.max(0, -flat[1]) * tall;
  const from = Math.max(0, Math.floor(left * scale)), to = Math.min(target.width, Math.ceil(right * scale));
  const above = Math.max(0, Math.floor(up * scale)), below = Math.min(target.height, Math.ceil(down * scale));
  return to > from && below > above ? [from, above, to - from, below - above] as const : null;
};

const drawCasts = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], lightOf: LightOfCast): void => {
  const { gl, layers, passes, mask, quality } = renderer;
  const { width, height } = frame.view;
  const scale = CAST_SCALE[quality];
  const target = fitLayer(gl, layers.casts, Math.round(width * scale), Math.round(height * scale));
  layers.casts = target;
  gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);
  for (const part of shown) {
    const { slot, scene, place } = part;
    for (const cast of place.casts) {
      const light = lightOf(cast, part);
      const scissor = light && reachOf(cast, { ...place, width }, light.flat, target);
      if (!scissor) continue;
      passes.cast.run({
        target, scissor, box: [0, 0, width, height],
        textures: { u_surface: slot.textures.surface, u_mask: mask },
        vectors: {
          u_view: [place.left, place.top], u_size: [scene.width, scene.height], u_sun: light.flat,
          u_foot: [cast.x, cast.foot, cast.ground, cast.halfWidth * 2], u_facing: castFacing(light.flat),
        },
        floats: { u_share: light.share },
        uints: { u_cast: cast.number },
      });
    }
  }
  gl.disable(gl.BLEND);
  gl.blendEquation(gl.FUNC_ADD);
};

export { drawCasts };
