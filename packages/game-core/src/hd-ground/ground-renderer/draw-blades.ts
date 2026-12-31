/* @layer bridge-wasm @kind logic */
import { LARGE_TRAP, SHADE_REACH, SPARK_REACH, sparkList } from '../ground-blades';
import type { Point } from '../ground-blades';
import { lampList } from '../ground-spikes';
import type { GroundGl, GroundScene, PictureSize, ShownBake } from './ground-renderer.type';

const drawBlades = ({ gl, blades, textures }: GroundGl, scene: GroundScene, size: PictureSize, bakes: readonly ShownBake[]): void => {
  const { mask: { width, height }, colors, left, top, blades: found } = scene, home = bakes[0]?.home;
  if (!found || !home) return;
  const view = [Math.floor(left - home[0]), Math.floor(top - home[1])] as const, zoom = [size.width / width, size.height / height] as const;
  const shared = { target: { framebuffer: null, ...size }, box: [0, 0, width, height] as const, isFlipped: true, floats: { u_bright: colors.brightness } };
  const boxAt = ([x, y]: Point, wide: number): [number, number, number, number] =>
    [(Math.floor(x) - view[0]) * zoom[0], size.height - (Math.floor(y) - view[1] + wide) * zoom[1], wide * zoom[0], wide * zoom[1]];
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  for (const { at, size: side, number, step } of found.traps) {
    (side === LARGE_TRAP ? blades.brass : blades.hedgehog).run({
      ...shared, scissor: boxAt([at[0] - SHADE_REACH, at[1] - SHADE_REACH], side + SHADE_REACH * 2), lists: { u_lamps: lampList(found.lamps) },
      textures: { u_mask: textures.mask, u_shown: textures.entries, u_palette: textures.palette, u_hub: blades.hub }, vectors: { u_view: view, u_trap: [...at, step, number] },
    });
  }
  for (const { from, dots } of found.bursts) {
    blades.sparks.run({
      ...shared, scissor: boxAt([from[0] - SPARK_REACH, from[1] - SPARK_REACH], SPARK_REACH * 2), lists: { u_sparks: sparkList(dots) },
      textures: { u_palette: textures.palette }, vectors: { u_view: view },
    });
  }
  gl.disable(gl.BLEND);
};

export { drawBlades };
