/* @layer bridge-wasm @kind logic */
import type { Rect } from '../joined-land';
import { fitLayer } from '../gl-passes';
import { colorOf } from './color-of';
import { lampLevel } from './lamp-level';
import { partOf } from './part-of';
import { LAMP_LIMIT, LAMP_STEPS, NO_TOP, TOP_SOFTNESS } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot } from './renderer.type';

const bakeLamps = ({ gl, passes }: Renderer, { scene, textures, layers, baked }: SceneSlot, hour: number, part?: Rect): void => {
  if (!scene) return;
  const { width, height } = scene;
  const lamps = scene.lamps.slice(0, LAMP_LIMIT);
  const levels = lamps.map((lamp) => Math.round(lampLevel(lamp, hour) * LAMP_STEPS) / LAMP_STEPS), key = `lit ${levels.join()}`;
  if (baked.lamps === key) return;
  const places = new Float32Array(LAMP_LIMIT * 4), colors = new Float32Array(LAMP_LIMIT * 4), tops = new Float32Array(LAMP_LIMIT * 4);
  for (const [at, lamp] of lamps.entries()) {
    places.set([lamp.x, lamp.y, lamp.height, lamp.isWindow ? -lamp.radius : lamp.radius], at * 4);
    tops.set(lamp.top === undefined ? NO_TOP : [lamp.top, TOP_SOFTNESS], at * 4);
    colors.set([...colorOf(lamp.color, 1), lamp.strength * (levels[at] ?? 1)], at * 4);
  }
  layers.lamps = fitLayer(gl, layers.lamps, width, height);
  passes.lamps.run({
    target: layers.lamps, box: [0, 0, width, height], scissor: partOf(part, layers.lamps, scene),
    textures: { u_surface: textures.surface, u_plan: textures.plan },
    vectors: { u_size: [width, height] }, ints: { u_count: lamps.length }, lists: { u_lamps: places, u_colors: colors, u_tops: tops },
  });
  baked.lamps = key;
};

export { bakeLamps };
