/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { ShadowRenderer } from '../renderer';
import { patchScene } from '../scene-patch';
import type { FreshTiles, LivePlace } from './live-scene.type';

const changePlace = (renderer: ShadowRenderer, { place, words, pixels, changed }: FreshTiles): LivePlace | null => {
  const { area, project, scene } = place, screen = project.screens[area];
  const patch = screen && patchScene({ project, screen, scene, area: pixels, changed });
  if (!patch) return null;
  const { left, top, right, bottom } = patch.box;
  renderer.changeScene(scene, patch.scene, { x: left * TILE_PX, y: top * TILE_PX, width: (right - left) * TILE_PX, height: (bottom - top) * TILE_PX });
  return { ...place, scene: patch.scene, words };
};

export { changePlace };
