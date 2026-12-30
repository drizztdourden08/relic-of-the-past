/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import { colorOf } from './color-of';
import { LAMP_LIMIT } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot } from './renderer.type';

const bakeLamps = ({ gl, passes }: Renderer, { scene, textures, layers, baked }: SceneSlot): void => {
  if (!scene || baked.lamps) return;
  const { width, height } = scene;
  const lamps = scene.lamps.slice(0, LAMP_LIMIT);
  const places = new Float32Array(LAMP_LIMIT * 4), colors = new Float32Array(LAMP_LIMIT * 4);
  for (const [at, lamp] of lamps.entries()) {
    places.set([lamp.x, lamp.y, lamp.height, lamp.isWindow ? -lamp.radius : lamp.radius], at * 4);
    colors.set([...colorOf(lamp.color, 1), lamp.strength], at * 4);
  }
  layers.lamps = fitLayer(gl, layers.lamps, width, height);
  passes.lamps.run({
    target: layers.lamps, box: [0, 0, width, height],
    textures: { u_surface: textures.surface, u_plan: textures.plan },
    vectors: { u_size: [width, height] }, ints: { u_count: lamps.length }, lists: { u_lamps: places, u_colors: colors },
  });
  baked.lamps = true;
};

export { bakeLamps };
