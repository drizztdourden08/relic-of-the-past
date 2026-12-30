/* @layer bridge-wasm @kind logic */
import type { PictureLayers } from './capture-frame.type';
import { captureState } from './capture-state';

const setPictureLayers = (layers: PictureLayers): (() => void) => {
  captureState.layers = layers;
  return () => {
    if (captureState.layers === layers) captureState.layers = null;
  };
};

export { setPictureLayers };
