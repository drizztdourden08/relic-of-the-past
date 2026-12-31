/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import { copyLayer } from './copy-layer';
import type { JoinedSlot, LayerToMove } from './joined-slot.type';
import { giveBack } from './give-back';
import { stampOf } from './stamp-of';

const moved = (gl: WebGL2RenderingContext, slot: JoinedSlot, one: LayerToMove, shift: readonly [number, number]): Layer => {
  const { layer } = one, ready = slot.ahead?.copies.get(layer), isReady = ready?.stamp === stampOf(slot, layer);
  if (ready && !isReady) giveBack(slot, { ...one, layer: ready.copy });
  const next = ready && isReady ? ready.copy : copyLayer(gl, slot, one, shift);
  giveBack(slot, one);
  return next;
};

export { moved };
