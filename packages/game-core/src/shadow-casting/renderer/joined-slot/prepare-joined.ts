/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../joined-land';
import { canCopyHeights } from './can-copy-heights';
import { copyLayer } from './copy-layer';
import type { JoinedSlot } from './joined-slot.type';
import { layersToMove } from './layers-to-move';
import { giveBack } from './spare-layer';
import { stampOf } from './stamps';

const isLike = (one: Rect, other: Rect): boolean => one.left === other.left && one.top === other.top && one.right === other.right && one.bottom === other.bottom;

const prepareJoined = (gl: WebGL2RenderingContext, slot: JoinedSlot, window: Rect): boolean => {
  const { scene, window: before } = slot;
  if (!scene || !before || !slot.sources || window.right - window.left !== scene.width || window.bottom - window.top !== scene.height || !canCopyHeights(gl)) return true;
  const all = layersToMove(slot), ahead = slot.ahead ?? { window, copies: new Map() }, isKnown = isLike(ahead.window, window);
  for (const one of all) {
    const known = ahead.copies.get(one.layer);
    if (!known || (isKnown && known.stamp === stampOf(slot, one.layer))) continue;
    giveBack(slot, { ...one, layer: known.copy });
    ahead.copies.delete(one.layer);
  }
  slot.ahead = isKnown ? ahead : { window, copies: ahead.copies };
  const next = all.find(({ layer }) => !ahead.copies.has(layer));
  if (next) ahead.copies.set(next.layer, { copy: copyLayer(gl, slot, next, [window.left - before.left, window.top - before.top]), stamp: stampOf(slot, next.layer) });
  return next === undefined;
};

export { prepareJoined };
