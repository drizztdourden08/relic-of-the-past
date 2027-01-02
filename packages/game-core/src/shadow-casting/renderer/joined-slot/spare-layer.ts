/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../gl-passes';
import type { Layer } from '../../gl-passes';
import { heightLayer } from './height-layer';
import type { JoinedSlot, LayerToMove } from './joined-slot.type';
import { spareKey } from './spare-key';

const spareLayer = (gl: WebGL2RenderingContext, { spares }: JoinedSlot, one: LayerToMove): Layer => {
  const { layer: { width, height }, sort } = one;
  return spares.get(spareKey(one))?.pop() ?? (sort === 'heights' ? heightLayer : createLayer)(gl, width, height);
};

export { spareLayer };
