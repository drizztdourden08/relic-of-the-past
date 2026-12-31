/* @layer bridge-wasm @kind logic */
import { copyMoved } from './copy-moved';
import type { Layer } from './gl-pass.type';
import type { LayerMove } from './moved-layer.type';

const movedLayer = (gl: WebGL2RenderingContext, spares: Map<string, Layer>, { layer, sort, create, ...move }: LayerMove): Layer => {
  const key = `${sort} ${String(layer.width)}x${String(layer.height)}`, next = spares.get(key) ?? create();
  copyMoved(gl, layer, next, move);
  spares.set(key, layer);
  return next;
};

export { movedLayer };
