/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../shadow-casting/joined-land';
import { fitLayer } from '../../shadow-casting/gl-passes';
import type { Box, GlPass, Layer } from '../../shadow-casting/gl-passes';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { destroyFBO } from '../../webgl/gl-helpers';
import { ATLAS_SIDE, ENTRY_COUNT, TILES_ACROSS } from '../water-ground';
import type { WaterGround } from '../water-ground';
import { fallsOf } from './falls-of';
import { JOIN_ROUNDS, NO_HEIGHTS } from './water-field.constants';
import { nearestLayer } from './nearest-layer';
import { numberTexture } from './number-texture';
import { shareTexture } from './share-texture';
import type { FieldPasses, WaterField } from './water-field.type';

const bakeField = (gl: WebGL2RenderingContext, passes: FieldPasses, ground: WaterGround): WaterField => {
  const width = ground.cols * TILE_PX, height = ground.rows * TILE_PX;
  const box: Box = [0, 0, width, height];
  const layer = (): Layer => fitLayer(gl, null, width, height);
  const words = numberTexture(gl, { data: ground.words, width: ground.cols, height: ground.rows });
  const atlas = numberTexture(gl, { data: ground.atlas, width: ATLAS_SIDE, height: ATLAS_SIDE });
  const natures = numberTexture(gl, { data: ground.natures, width: TILES_ACROSS, height: TILES_ACROSS });
  const kinds = numberTexture(gl, { data: ground.kinds.classes, width: ENTRY_COUNT, height: 1 });
  const open = shareTexture(gl, { data: ground.open, width: ground.cols, height: ground.rows });
  const things = shareTexture(gl, { data: ground.things, width: ground.cols, height: ground.rows });
  const classes = layer(), half = layer(), distance = layer(), spread = layer(), field = layer();
  const twice = (pass: GlPass, target: Layer): void => {
    pass.run({ target: half, box, textures: { u_from: classes.texture }, vectors: { u_step: [1, 0] } });
    pass.run({ target, box, textures: { u_from: half.texture }, vectors: { u_step: [0, 1] } });
  };
  const solid = numberTexture(gl, { data: ground.solid, width: ground.cols, height: ground.rows });
  const heights = nearestLayer(gl, width, height), found = nearestLayer(gl, width, height), mirror = nearestLayer(gl, width, height);
  const given = numberTexture(gl, ground.heights ? { data: ground.heights, width, height } : NO_HEIGHTS);
  passes.classes.run({ target: classes, box, textures: { u_words: words, u_atlas: atlas, u_kinds: kinds, u_natures: natures } });
  for (const part of ground.parts?.slice(1) ?? []) {
    const cut = rectShared({ left: 0, top: 0, right: width, bottom: height }, { left: part.left, top: part.top, right: part.left + part.width, bottom: part.top + part.height });
    if (!cut) continue;
    const own = numberTexture(gl, { data: part.kinds.classes, width: ENTRY_COUNT, height: 1 });
    passes.classes.run({ target: classes, box, scissor: [cut.left, cut.top, cut.right - cut.left, cut.bottom - cut.top], textures: { u_words: words, u_atlas: atlas, u_kinds: own, u_natures: natures } });
    gl.deleteTexture(own);
  }
  for (let round = 0; round < JOIN_ROUNDS; round += 1) {
    const [from, to] = round % 2 === 0 ? [classes, half] : [half, classes];
    passes.join.run({ target: to, box, textures: { u_from: from.texture } });
  }
  passes.heights.run({ target: heights, box, textures: { u_from: classes.texture, u_words: words, u_atlas: atlas, u_solid: solid, u_given: given }, floats: { u_isGiven: ground.heights ? 1 : 0 } });
  passes.mirror.run({ target: found, box, textures: { u_from: classes.texture, u_heights: heights.texture } });
  passes.fade.run({ target: mirror, box, textures: { u_from: found.texture, u_classes: classes.texture } });
  const falls = fallsOf(gl, passes, ground, classes);
  twice(passes.distance, distance);
  twice(passes.spread, spread);
  passes.field.run({ target: field, box, textures: { u_classes: classes.texture, u_distance: distance.texture, u_spread: spread.texture } });
  for (const { framebuffer, texture } of [classes, half, distance, spread, heights, found]) if (framebuffer) destroyFBO(gl, { framebuffer, texture });
  for (const texture of [words, atlas, natures, solid, given]) gl.deleteTexture(texture);
  return { layer: field, mirror, falls, kinds, open, things, width, height };
};

export { bakeField };
