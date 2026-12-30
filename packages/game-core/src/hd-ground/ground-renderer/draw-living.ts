/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../../shadow-casting/gl-passes';
import { clearLayer } from '../../shadow-casting/renderer/clear-layer';
import { windVectors } from '../../wind-now';
import { cutList } from '../ground-cuts';
import { PRESS_CELL_PX, PRESS_COLS, PRESS_ROWS } from '../ground-sway';
import type { GroundGl, GroundScene, ShownBake } from './ground-renderer.type';

const drawLiving = ({ gl, living }: GroundGl, scene: GroundScene, bakes: readonly ShownBake[]): WebGLTexture | null => {
  if (!living || scene.isStill) return null;
  const { left, top, time, movers, wind, cuts } = scene, { width, height } = scene.mask;
  const press = living.press.step({ left, top, time, movers });
  const target = living.layer = clearLayer(gl, fitLayer(gl, living.layer, width, height), [0, 0, 0, 0]);
  for (const { home, bake: { width: across, height: down, layers } } of bakes) {
    for (const pass of [living.tuft, living.high]) {
      pass.run({
        target, box: [0, 0, width, height],
        textures: { u_kind: layers.kind.texture, u_field: layers.field.texture, u_land: layers.land.texture, u_press: press },
        floats: { u_isAside: 0, u_isHigh: pass === living.high ? 1 : 0, u_cell: PRESS_CELL_PX, u_seconds: time / 1000 },
        vectors: { u_size: [across, down], u_home: home, u_shift: [left - home[0], top - home[1]], u_cells: [PRESS_COLS, PRESS_ROWS], ...windVectors(wind) },
      });
    }
  }
  if (cuts.length > 0) {
    living.chip.run({
      target, box: [0, 0, width, height], textures: {}, lists: { u_cuts: cutList(cuts, time) }, vectors: { u_view: [left, top], ...windVectors(wind) },
    });
  }
  return target.texture;
};

export { drawLiving };
