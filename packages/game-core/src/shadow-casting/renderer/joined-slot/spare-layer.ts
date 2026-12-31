/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../gl-passes';
import type { Layer } from '../../gl-passes';
import { heightLayer } from './height-layer';
import type { JoinedSlot, LayerToMove } from './joined-slot.type';

const keyOf = ({ layer: { width, height }, sort }: LayerToMove): string => `${sort} ${String(width)}x${String(height)}`;

const spareLayer = (gl: WebGL2RenderingContext, { spares }: JoinedSlot, one: LayerToMove): Layer => {
  const { layer: { width, height }, sort } = one;
  return spares.get(keyOf(one))?.pop() ?? (sort === 'heights' ? heightLayer : createLayer)(gl, width, height);
};

const giveBack = ({ spares }: JoinedSlot, one: LayerToMove): void => {
  spares.set(keyOf(one), [...(spares.get(keyOf(one)) ?? []), one.layer]);
};

export { giveBack, spareLayer };
