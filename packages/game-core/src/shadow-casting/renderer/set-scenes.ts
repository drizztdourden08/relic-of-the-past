/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot } from './renderer.type';
import { uploadScene } from './upload-scene';

const setScenes = (renderer: Renderer, scenes: readonly LightScene[]): void => {
  const { gl, slots } = renderer;
  const free = slots.filter(({ scene }) => !scene || !scenes.includes(scene));
  renderer.slots = [
    ...scenes.flatMap((scene): SceneSlot[] => {
      const known = slots.find((slot) => slot.scene === scene);
      if (known) return [known];
      const slot = free.shift();
      if (!slot) return [];
      Object.assign(slot, { scene, shownFrom: null, goneFrom: null });
      uploadScene(gl, slot);
      return [slot];
    }),
    ...free.map((slot) => Object.assign(slot, { scene: null })),
  ];
};

export { setScenes };
