/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { fitLayer } from '../../shadow-casting/gl-passes';
import type { Box, GlPass, Layer } from '../../shadow-casting/gl-passes';
import { destroyFBO } from '../../webgl/gl-helpers';
import { ATLAS_SIDE, ENTRY_COUNT, hasFalls, TILES_ACROSS } from '../water-ground';
import type { WaterGround } from '../water-ground';
import { fallsOf } from './falls-of';
import { layClasses } from './lay-classes';
import { nearestLayer } from './nearest-layer';
import { numberTexture } from './number-texture';
import { shareTexture } from './share-texture';
import { JOIN_ROUNDS, NO_HEIGHTS } from './water-field.constants';
import type { FieldPasses, FieldSteps } from './water-field.type';

const fieldInSteps = (gl: WebGL2RenderingContext, passes: FieldPasses, ground: WaterGround): FieldSteps => {
  const { cols, rows } = ground, width = cols * TILE_PX, height = rows * TILE_PX, box: Box = [0, 0, width, height];
  const layer = (): Layer => fitLayer(gl, null, width, height), near = (): Layer => nearestLayer(gl, width, height);
  const cells = (data: Uint8Array | Uint16Array): WebGLTexture => numberTexture(gl, { data, width: cols, height: rows });
  const words = cells(ground.words), solid = cells(ground.solid), atlas = numberTexture(gl, { data: ground.atlas, width: ATLAS_SIDE, height: ATLAS_SIDE });
  const natures = numberTexture(gl, { data: ground.natures, width: TILES_ACROSS, height: TILES_ACROSS }), given = numberTexture(gl, ground.heights ? { data: ground.heights, width, height } : NO_HEIGHTS);
  const classes = layer(), half = layer(), distance = layer(), spread = layer(), heights = near(), found = near();
  const falling = hasFalls(ground);
  const field = {
    layer: layer(), mirror: near(), falls: falling ? near() : nearestLayer(gl, 1, 1), width, height, kinds: numberTexture(gl, { data: ground.kinds.classes, width: ENTRY_COUNT, height: 1 }),
    open: shareTexture(gl, { data: ground.open, width: cols, height: rows }), things: shareTexture(gl, { data: ground.things, width: cols, height: rows }),
  };
  const twice = (pass: GlPass, target: Layer): (() => void)[] => [
    () => pass.run({ target: half, box, textures: { u_from: classes.texture }, vectors: { u_step: [1, 0] } }), () => pass.run({ target, box, textures: { u_from: half.texture }, vectors: { u_step: [0, 1] } }),
  ];
  const drop = (): void => {
    for (const { framebuffer, texture } of [classes, half, distance, spread, heights, found]) if (framebuffer) destroyFBO(gl, { framebuffer, texture });
    for (const texture of [words, atlas, natures, solid, given]) gl.deleteTexture(texture);
  };
  const steps = [
    () => layClasses(gl, passes, ground, { target: classes, textures: { u_words: words, u_atlas: atlas, u_natures: natures } }),
    ...Array.from({ length: JOIN_ROUNDS }, (_, round) => () => passes.join.run({ target: round % 2 === 0 ? half : classes, box, textures: { u_from: (round % 2 === 0 ? classes : half).texture } })),
    () => passes.heights.run({ target: heights, box, textures: { u_from: classes.texture, u_words: words, u_atlas: atlas, u_solid: solid, u_given: given }, floats: { u_isGiven: ground.heights ? 1 : 0 } }),
    () => passes.mirror.run({ target: found, box, textures: { u_from: classes.texture, u_heights: heights.texture } }),
    () => passes.fade.run({ target: field.mirror, box, textures: { u_from: found.texture, u_classes: classes.texture } }),
    ...(falling ? [() => fallsOf(gl, passes, ground, { classes, falls: field.falls })] : []),
    ...twice(passes.distance, distance), ...twice(passes.spread, spread),
    () => passes.field.run({ target: field.layer, box, textures: { u_classes: classes.texture, u_distance: distance.texture, u_spread: spread.texture } }),
    drop,
  ];
  return { field, steps };
};

export { fieldInSteps };
