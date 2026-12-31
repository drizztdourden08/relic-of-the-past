/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { LightScene } from '../../shadow-casting/height-scene';
import { cropper } from './cropper';
import { PICTURE_CHANNELS, RIM_TILES } from './rimmed-land.constants';

const croppedScene = (scene: LightScene, size: number): LightScene => {
  const cut = cropper(scene.width, size), { surface, plan, marks, tint } = scene, rim = RIM_TILES * TILE_PX;
  return {
    ...scene, width: size, height: size, surface: cut(surface, PICTURE_CHANNELS), plan: cut(plan, PICTURE_CHANNELS), marks: cut(marks, PICTURE_CHANNELS), tint: tint && cut(tint, tint.length / (scene.width * scene.height)),
    lamps: scene.lamps.map((lamp) => ({ ...lamp, x: lamp.x - rim, y: lamp.y - rim, ...(lamp.top === undefined ? {} : { top: lamp.top - rim }) })),
  };
};

export { croppedScene };
