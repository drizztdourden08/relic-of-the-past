/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot } from './renderer.type';
import { LONG_SHOWN } from './renderer.constants';
import { uploadScene } from './upload-scene';

const setScenes = (renderer: Renderer, scenes: readonly LightScene[]): void => {
  const { gl, slots } = renderer;
  const free = slots.filter(({ scene }) => !scene || !scenes.includes(scene));
  const taken = (): SceneSlot | undefined => {
    const empty = free.findIndex(({ scene }) => !scene);
    return free.splice(empty < 0 ? free.length - 1 : empty, 1)[0];
  };
  const shown = scenes.flatMap((scene): SceneSlot[] => {
    const known = slots.find((slot) => slot.scene === scene);
    if (known) return [known];
    const slot = taken();
    if (!slot) return [];
    Object.assign(slot, { scene, shownFrom: null, goneFrom: null });
    uploadScene(gl, slot);
    return [slot];
  });
  renderer.slots = [...shown, ...free.map((slot) => Object.assign(slot, { shownFrom: LONG_SHOWN, goneFrom: null }))];
};

export { setScenes };
