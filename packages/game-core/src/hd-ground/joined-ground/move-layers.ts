/* @layer bridge-wasm @kind logic */
import { createLayer, movedLayer } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import type { LayerName } from '../ground-bake';
import type { BakeMove } from './create-joined-bake.type';
import { emptyNumbers } from './empty-numbers';

const moveLayers = ({ gl, bake, spares }: BakeMove, across: number, down: number): void => {
  const moved = (layer: Layer): Layer => (layer.width === 1 ? layer : movedLayer(gl, spares, { layer, sort: 'colors', across, down, create: () => createLayer(gl, layer.width, layer.height) }));
  for (const name of Object.keys(bake.layers) as LayerName[]) bake.layers[name] = moved(bake.layers[name]);
  for (const [texture, isWide] of [[bake.kinds, false], [bake.entries, false], [bake.clean, false], [bake.wallInks, false], [bake.surface, true]] as const) emptyNumbers(gl, { width: bake.width, height: bake.height, isWide }, texture);
};

export { moveLayers };
