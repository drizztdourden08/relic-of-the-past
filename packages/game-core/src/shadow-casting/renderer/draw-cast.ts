/* @layer bridge-wasm @kind logic */
import type { Layer } from '../gl-passes';
import { castBox } from './cast-box';
import { castFacing } from './cast-facing';
import type { Renderer } from './renderer-state.type';
import type { CastDraw } from './renderer.type';

const drawCast = ({ passes, mask }: Renderer, { part, cast, light, view, target, isLamp }: CastDraw): void => {
  const { slot, scene, place } = part;
  if (cast.upright === 0) return;
  const { flat, lamp } = light;
  const scissor = castBox(cast, { ...place, width: view.width }, light, target);
  if (!scissor) return;
  passes.cast.run({
    target, scissor, box: [0, 0, view.width, view.height],
    textures: { u_surface: slot.textures.surface, u_mask: mask },
    vectors: {
      u_view: [place.left, place.top], u_size: [scene.width, scene.height], u_sun: flat,
      u_foot: [cast.x, cast.foot, cast.ground, cast.halfWidth * 2], u_facing: castFacing(flat),
      u_lamp: [lamp?.height ?? 0, lamp?.away ?? 0, cast.upright],
    },
    floats: { u_share: light.share, u_isLamp: lamp ? 1 : 0, u_isWhole: isLamp ? 1 : 0 },
    uints: { u_cast: cast.number },
  });
};

export { drawCast };
