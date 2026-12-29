/* @layer bridge-wasm @kind logic */
import { createWaterLayer } from './create-water-layer';
import type { WaterLayer } from './create-water-layer';
import type { WaterEffect, WaterEffectInput, WaterEffectOptions, WaterPicture } from './world-map-water.type';

const createWaterEffect = ({ strength, isStill }: WaterEffectOptions): WaterEffect => {
  const layers = new Map<WaterPicture, WaterLayer | null>();
  const layerOf = ({ gl, picture }: WaterEffectInput): WaterLayer | null => {
    if (!layers.has(picture)) layers.set(picture, createWaterLayer(gl, picture));
    return layers.get(picture) ?? null;
  };
  const effect = (input: WaterEffectInput): void => {
    if (!isStill()) layerOf(input)?.draw(input, strength);
  };
  const dispose = (): void => {
    layers.forEach((layer) => layer?.dispose());
    layers.clear();
  };
  return Object.assign(effect, { dispose });
};

export { createWaterEffect };
