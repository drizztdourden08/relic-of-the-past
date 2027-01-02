/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { ShadowRenderer } from './live-scene.type';

const keepScenes = (renderer: Pick<ShadowRenderer, 'setScenes'>): ((scenes: readonly LightScene[]) => void) => {
  let held: readonly LightScene[] = [];
  return (scenes) => {
    if (scenes.length === held.length && scenes.every((scene, at) => scene === held[at])) return;
    held = scenes;
    renderer.setScenes(scenes);
  };
};

export { keepScenes };
