/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { calmOver } from './calm-over';
import { cellFacts } from './cell-facts';
import { hasFalls } from './has-falls';
import { isFiery } from './is-fiery';
import { roomFlow } from './room-flow';
import { roomNatures } from './room-natures';
import { tileAtlas } from './tile-atlas';
import { CALM, WATER_PLANES } from './water-ground.constants';
import type { WaterGround, WaterKinds } from './water-ground.type';
import { wetCells } from './wet-cells';

const sameBytes = (one: Uint8Array | Uint16Array, other: Uint8Array | Uint16Array): boolean =>
  one.length === other.length && one.every((value, at) => value === other[at]);

const sameField = (one: WaterGround, other: WaterGround): boolean =>
  sameBytes(one.words, other.words) && sameBytes(one.kinds.classes, other.kinds.classes) && sameBytes(one.natures, other.natures) &&
  sameBytes(one.atlas, other.atlas) && sameBytes(one.depths, other.depths) && sameBytes(one.solid, other.solid) && sameBytes(one.open, other.open);

const roomGrounds = (tiles: AreaTiles, layers: Uint16Array, kinds: WaterKinds, previous: readonly WaterGround[] = []): WaterGround[] => WATER_PLANES.flatMap((plane, at) => {
  const { cols, rows, attributes, cgram } = tiles;
  if (isFiery(cgram)) return [];
  const words = layers.subarray(at * cols * rows, (at + 1) * cols * rows), natures = roomNatures(attributes);
  const known = previous.find((ground) => ground.plane === plane && ground.cols === cols && ground.rows === rows);
  if (!wetCells(words, attributes).includes(true) && !hasFalls({ words, natures })) return [];
  const open = plane === 'veil' ? calmOver(layers.subarray(0, cols * rows), attributes, natures) : null;
  const atlas = tileAtlas(tiles, words), facts = cellFacts(words, attributes, natures, cols);
  const ground: WaterGround = {
    cols, rows, words, plane, isRoom: true, flow: roomFlow(words), kinds,
    atlas, open: open ?? new Uint8Array(cols * rows).fill(CALM), ...facts,
  };
  return [known && sameField(known, ground) ? known : ground];
});

export { roomGrounds };
