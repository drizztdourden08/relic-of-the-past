/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../../shadow-casting/gl-passes';
import { clearLayer } from '../../shadow-casting/renderer/clear-layer';
import { cutList } from '../ground-cuts';
import { PRESS_CELL_PX, PRESS_COLS, PRESS_ROWS } from '../ground-sway';
import type { GroundGl, GroundScene, ShownBake } from './ground-renderer.type';

const drawLiving = ({ gl, living }: GroundGl, scene: GroundScene, bakes: readonly ShownBake[]): WebGLTexture | null => {
  const grown = bakes.filter(({ bake }) => bake.parts.hasGrass && !bake.isRoom);
  if (!living || scene.isStill || grown.length === 0) return null;
  const { left, top, time, movers, wind, cuts } = scene, { width, height } = scene.mask;
  const press = living.press.step({ left, top, time, movers });
  const target = living.layer = clearLayer(gl, fitLayer(gl, living.layer, width, height), [0, 0, 0, 0]);
  for (const { home, bake: { width: across, height: down, layers, surface, hasSand } } of grown) {
    for (const pass of [living.tuft, living.high]) {
      pass.run({
        target, box: [0, 0, width, height],
        textures: { u_kind: layers.kind.texture, u_field: layers.field.texture, u_land: layers.land.texture, u_press: press, u_surface: surface },
        floats: { u_isAside: 0, u_hasSand: hasSand ? 1 : 0, u_isHigh: pass === living.high ? 1 : 0, u_cell: PRESS_CELL_PX, u_seconds: time / 1000 },
        vectors: { u_size: [across, down], u_home: home, u_shift: [left - home[0], top - home[1]], u_cells: [PRESS_COLS, PRESS_ROWS], ...wind },
      });
    }
  }
  if (cuts.length > 0) {
    living.chip.run({
      target, box: [0, 0, width, height], textures: {}, lists: { u_cuts: cutList(cuts, time) }, vectors: { u_view: [left, top], ...wind },
    });
  }
  return target.texture;
};

export { drawLiving };
