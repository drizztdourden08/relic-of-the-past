/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../shadow-casting/gl-passes';
import type { GroundBake } from './ground-bake.type';

const bakeLayers = (layer: () => Layer, wall: () => Layer): GroundBake['layers'] => ({
  kind: layer(), field: layer(), land: layer(), close: layer(), rock: wall(), bent: wall(), baked: layer(), under: layer(),
});

export { bakeLayers };
