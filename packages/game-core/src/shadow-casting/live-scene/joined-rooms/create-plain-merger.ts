/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { FrameMask, PlainPicture } from '../../renderer';
import { BODY_LAYER, MASK_CHANNELS } from './joined-rooms.constants';
import type { KeptRoom } from './joined-rooms.type';
import { ownFigures } from './own-figures';

type PlainMerger = (rooms: readonly KeptRoom[], mask: FrameMask, seen: Rect) => PlainPicture | null;

const wordsOf = ({ data }: PlainPicture): Uint32Array => new Uint32Array(data.buffer, data.byteOffset, data.byteLength / Uint32Array.BYTES_PER_ELEMENT);

const createPlainMerger = (): PlainMerger => {
  const now: { data: Uint8Array } = { data: new Uint8Array(0) };
  return (rooms, mask, seen) => {
    const { width, height } = mask, dark = rooms.filter(({ seen: { room } }) => room.original?.width === width && room.original.height === height), [first] = dark;
    if (!first?.seen.room.original) return null;
    if (dark.length === 1 && first.seen.isPlayed) return first.seen.room.original;
    if (now.data.length !== width * height * 4) now.data = new Uint8Array(width * height * 4);
    const merged = { data: now.data, width, height }, to = wordsOf(merged), own = ownFigures();
    if (first.seen.isPlayed) now.data.set(first.seen.room.original.data);
    for (const { seen: { room: { original }, part, isPlayed } } of dark) {
      const cut = original && !isPlayed ? rectShared(part, seen) : null, from = original && wordsOf(original);
      if (!cut || !from) continue;
      for (let y = cut.top - seen.top; y < cut.bottom - seen.top; y += 1) {
        for (let at = y * width + cut.left - seen.left, end = y * width + cut.right - seen.left; at < end; at += 1) {
          const number = mask.data[at * MASK_CHANNELS + 1] ?? 0, isOwnFigure = mask.data[at * MASK_CHANNELS] === BODY_LAYER && number > 0 && number <= own;
          if (!isOwnFigure) to[at] = from[at] ?? 0;
        }
      }
    }
    return merged;
  };
};

export { createPlainMerger };
