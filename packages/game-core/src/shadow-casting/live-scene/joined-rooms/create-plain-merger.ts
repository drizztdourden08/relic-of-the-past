/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { FrameMask, PlainPicture } from '../../renderer';
import type { PlainMerger } from './create-plain-merger.type';
import { BODY_LAYER, MASK_CHANNELS } from './joined-rooms.constants';
import type { KeptRoom } from './joined-rooms.type';
import { ownFigures } from './own-figures';

const wordsOf = ({ data }: PlainPicture): Uint32Array => new Uint32Array(data.buffer, data.byteOffset, data.byteLength / Uint32Array.BYTES_PER_ELEMENT);

const isOfSize = ({ width, height }: FrameMask) => ({ seen: { room: { original } } }: KeptRoom): boolean => original?.width === width && original.height === height;

const layPlain = (to: Uint32Array, { data, width }: FrameMask, { seen: { room: { original }, part } }: KeptRoom, seen: Rect): void => {
  const cut = rectShared(part, seen), from = original && wordsOf(original), own = ownFigures();
  if (!cut || !from) return;
  const isOwnFigure = (at: number): boolean => {
    const number = data[at * MASK_CHANNELS + 1] ?? 0;
    return data[at * MASK_CHANNELS] === BODY_LAYER && number > 0 && number <= own;
  };
  for (let y = cut.top - seen.top; y < cut.bottom - seen.top; y += 1) {
    for (let at = y * width + cut.left - seen.left, end = y * width + cut.right - seen.left; at < end; at += 1) if (!isOwnFigure(at)) to[at] = from[at] ?? 0;
  }
};

const createPlainMerger = (): PlainMerger => {
  const now: { data: Uint8Array } = { data: new Uint8Array(0) };
  return (rooms, mask, seen) => {
    const { width, height } = mask, dark = rooms.filter(isOfSize(mask)), [first] = dark, played = first?.seen.isPlayed ? first.seen.room.original : null;
    if (!first) return null;
    if (dark.length === 1 && played) return played;
    if (now.data.length !== width * height * 4) now.data = new Uint8Array(width * height * 4);
    const merged = { data: now.data, width, height }, to = wordsOf(merged);
    if (played) now.data.set(played.data);
    else now.data.fill(0);
    for (const room of dark) if (!room.seen.isPlayed) layPlain(to, mask, room, seen);
    return merged;
  };
};

export { createPlainMerger };
