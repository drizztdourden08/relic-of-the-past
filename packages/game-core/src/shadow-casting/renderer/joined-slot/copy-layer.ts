/* @layer bridge-wasm @kind logic */
import { copyMoved } from '../../gl-passes';
import type { Layer } from '../../gl-passes';
import type { JoinedSlot, LayerToMove } from './joined-slot.type';
import { spareLayer } from './spare-layer';

const copyLayer = (gl: WebGL2RenderingContext, slot: JoinedSlot, one: LayerToMove, [across, down]: readonly [number, number]): Layer => {
  const next = spareLayer(gl, slot, one), { layer, halves = 1 } = one, scale = slot.scene ? layer.width / slot.scene.width : 1;
  copyMoved(gl, layer, next, { across: across * scale, down: down * scale, half: layer.height / halves });
  return next;
};

export { copyLayer };
