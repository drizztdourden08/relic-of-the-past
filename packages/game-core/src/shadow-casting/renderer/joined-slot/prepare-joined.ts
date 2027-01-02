/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { Rect } from '../../joined-land';
import { canCopyHeights } from './can-copy-heights';
import { copyLayer } from './copy-layer';
import type { JoinedSlot, LayerCopy } from './joined-slot.type';
import { layersToMove } from './layers-to-move';
import { giveBack } from './give-back';
import { stampOf } from './stamp-of';

const isLike = (one: Rect, other: Rect): boolean => one.left === other.left && one.top === other.top && one.right === other.right && one.bottom === other.bottom;

const canMove = (gl: WebGL2RenderingContext, { scene, window: before, sources }: JoinedSlot, { left, top, right, bottom }: Rect): boolean =>
  before !== null && sources !== null && right - left === scene?.width && bottom - top === scene.height && canCopyHeights(gl);

const dropOld = (slot: JoinedSlot, copies: Map<Layer, LayerCopy>, isKnown: boolean): void => {
  for (const one of layersToMove(slot)) {
    const known = copies.get(one.layer);
    if (!known || (isKnown && known.stamp === stampOf(slot, one.layer))) continue;
    giveBack(slot, { ...one, layer: known.copy });
    copies.delete(one.layer);
  }
};

const prepareJoined = (gl: WebGL2RenderingContext, slot: JoinedSlot, window: Rect): boolean => {
  const { window: before } = slot;
  if (!before || !canMove(gl, slot, window)) return true;
  const copies = slot.ahead?.copies ?? new Map<Layer, LayerCopy>();
  dropOld(slot, copies, slot.ahead !== null && isLike(slot.ahead.window, window));
  slot.ahead = { window, copies };
  const next = layersToMove(slot).find(({ layer }) => !copies.has(layer));
  if (next) copies.set(next.layer, { copy: copyLayer(gl, slot, next, [window.left - before.left, window.top - before.top]), stamp: stampOf(slot, next.layer) });
  return next === undefined;
};

export { prepareJoined };
