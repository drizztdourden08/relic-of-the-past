/* @layer bridge-wasm @kind logic */
import { castBox } from './cast-box';
import { drawnOf } from './drawn-of';
import { THICKEST_BODY, THINNEST_BODY } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { CastDraw } from './renderer.type';

const drawCast = ({ passes, mask, picture }: Renderer, { part, cast, light, frame, target, use }: CastDraw): void => {
  const { slot, scene, place } = part;
  if (cast.upright === 0) return;
  const { flat, lamp } = light, { view } = frame;
  const scissor = castBox(cast, { ...place, width: view.width }, light, target);
  if (!scissor) return;
  passes.cast.run({
    target, scissor, box: [0, 0, view.width, view.height],
    textures: { u_surface: slot.textures.surface, u_mask: mask, u_picture: picture },
    vectors: {
      u_view: [place.left, place.top], u_size: [scene.width, scene.height], u_sun: flat,
      u_foot: [cast.x, cast.foot, cast.ground, cast.halfWidth],
      u_girth: [cast.girth, Math.min(THICKEST_BODY, Math.max(THINNEST_BODY, cast.girth * 0.5)), cast.height, cast.lowest - 0.5],
      u_body: [cast.x - place.left - cast.halfWidth, cast.top - place.top, cast.halfWidth * 2, cast.foot - cast.top], u_frame: [view.width, view.height], u_drawn: drawnOf(frame),
      u_lamp: [lamp?.height ?? 0, lamp?.away ?? 0, cast.upright],
    },
    floats: { u_share: light.share, u_isLamp: lamp ? 1 : 0, u_isWhole: use === 'channel' ? 1 : 0, u_isTint: use === 'tint' ? 1 : 0 },
    uints: { u_cast: cast.number },
  });
};

export { drawCast };
