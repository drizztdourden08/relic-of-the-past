/* @layer bridge-wasm @kind logic */
import { numberTexture } from '../../hd-water/water-field';
import { fitLayer } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import type { GroundKinds } from '../ground-kinds';
import type { GroundBake } from './ground-bake.type';

const openBake = (gl: WebGL2RenderingContext, { width, height, kinds, entries, clean }: GroundKinds): GroundBake => {
  const layer = (): Layer => fitLayer(gl, null, width, height);
  return {
    width, height,
    kinds: numberTexture(gl, { data: kinds, width, height }), entries: numberTexture(gl, { data: entries, width, height }),
    clean: numberTexture(gl, { data: clean, width, height }),
    layers: { kind: layer(), field: layer(), land: layer(), baked: layer(), under: layer() },
  };
};

export { openBake };
