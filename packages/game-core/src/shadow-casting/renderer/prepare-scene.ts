/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { Renderer } from './renderer-state.type';
import { LONG_SHOWN } from './renderer.constants';
import { uploadScene } from './upload-scene';

const prepareScene = (renderer: Renderer, scene: LightScene): void => {
  const { gl, slots } = renderer, slot = slots.at(-1);
  renderer.ahead = scene;
  if (!slot || slots.some((known) => known.scene === scene)) return;
  Object.assign(slot, { scene, shownFrom: LONG_SHOWN, goneFrom: null });
  uploadScene(gl, slot);
};

export { prepareScene };
