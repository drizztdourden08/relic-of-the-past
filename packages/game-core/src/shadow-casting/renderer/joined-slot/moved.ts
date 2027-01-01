/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import { copyLayer } from './copy-layer';
import type { JoinedSlot, LayerToMove } from './joined-slot.type';
import { giveBack } from './give-back';
import { stampOf } from './stamp-of';

const matchesShift = ({ ahead, window }: JoinedSlot, [x, y]: readonly [number, number]): boolean =>
  ahead !== null && window !== null && ahead.window.left === window.left + x && ahead.window.top === window.top + y;

const moved = (gl: WebGL2RenderingContext, slot: JoinedSlot, one: LayerToMove, shift: readonly [number, number]): Layer => {
  const { layer } = one, { ahead } = slot, ready = ahead?.copies.get(layer);
  const isReady = matchesShift(slot, shift) && ready?.stamp === stampOf(slot, layer);
  if (ready && !isReady) giveBack(slot, { ...one, layer: ready.copy });
  const next = ready && isReady ? ready.copy : copyLayer(gl, slot, one, shift);
  giveBack(slot, one);
  return next;
};

export { moved };
