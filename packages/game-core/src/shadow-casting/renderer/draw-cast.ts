/* @layer bridge-wasm @kind logic */
import type { Layer } from '../gl-passes';
import { castBox } from './cast-box';
import { castFacing } from './cast-facing';
import type { Renderer } from './renderer-state.type';
import type { CastDraw } from './renderer.type';

const drawCast = ({ passes, mask }: Renderer, { part, cast, light, view, target, isLamp }: CastDraw): void => {
  const { slot, scene, place } = part;
  const scissor = castBox(cast, { ...place, width: view.width }, light.flat, target);
  if (!scissor) return;
  passes.cast.run({
    target, scissor, box: [0, 0, view.width, view.height],
    textures: { u_surface: slot.textures.surface, u_mask: mask },
    vectors: {
      u_view: [place.left, place.top], u_size: [scene.width, scene.height], u_sun: light.flat,
      u_foot: [cast.x, cast.foot, cast.ground, cast.halfWidth * 2], u_facing: castFacing(light.flat),
    },
    floats: { u_share: light.share, u_isLamp: isLamp ? 1 : 0 },
    uints: { u_cast: cast.number },
  });
};

export { drawCast };
