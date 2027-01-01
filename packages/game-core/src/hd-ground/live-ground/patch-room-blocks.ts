/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { CellBox, GroundKinds } from '../ground-kinds';
import { FIELD_INK } from '../ground-spikes/ground-spikes.constants';
import { ROLE, SURFACE_BYTES } from '../ground-surfaces';
import { ROOM_CELLS, ROOM_COLS, WORD_SPAN } from '../room-floors/room-floors.constants';

const blockWords = new Set([0x922, 0x923, 0x932, 0x933]);
const localRoles = new Set<number>([ROLE.none, ROLE.floorTile, ROLE.sand]);
const tileBytes = (ground: GroundKinds) => [
  [ground.entries, 1], [ground.kinds, 1], [ground.surface.bytes, SURFACE_BYTES],
  ...(ground.clean === ground.entries ? [] : [[ground.clean, 1] as const]),
] as const;

const startOf = (cell: number, width: number): number => (Math.floor(cell / ROOM_COLS) * width + cell % ROOM_COLS) * TILE_PX;

const pictures = new WeakMap<GroundKinds, Map<number, readonly Uint8Array[]>>();
const pictureKey = (words: Uint16Array, cell: number): number => (words[cell] ?? 0) * WORD_SPAN + (words[cell + ROOM_CELLS] ?? 0);

const pictureAt = (ground: GroundKinds, cell: number): Uint8Array[] | null => {
  const first = startOf(cell, ground.width);
  const picture = tileBytes(ground).map(([data, channels]) => {
    const own = new Uint8Array(TILE_PX * TILE_PX * channels);
    for (let row = 0; row < TILE_PX; row += 1) {
      const from = (first + row * ground.width) * channels;
      own.set(data.subarray(from, from + TILE_PX * channels), row * TILE_PX * channels);
    }
    return own;
  });
  if (picture[0]?.some((ink) => ink >= FIELD_INK)) return null;
  return picture[2]?.every((role, at) => at % SURFACE_BYTES !== 0 || localRoles.has(role)) ? picture : null;
};

const canPatch = (count: number, box: CellBox): boolean => count > 0 && count <= 8 && (box.right - box.left) * (box.bottom - box.top) <= 16;

const blockChanges = (before: Uint16Array, after: Uint16Array): { changed: number[]; box: CellBox } | null => {
  const changed: number[] = [];
  const box = { left: ROOM_COLS, top: ROOM_COLS, right: 0, bottom: 0 };
  for (let cell = 0; cell < before.length; cell += 1) {
    if (before[cell] === after[cell]) continue;
    if (cell >= ROOM_CELLS || (!blockWords.has(before[cell] ?? 0) && !blockWords.has(after[cell] ?? 0))) return null;
    changed.push(cell);
    const x = cell % ROOM_COLS, y = Math.floor(cell / ROOM_COLS);
    box.left = Math.min(box.left, x); box.right = Math.max(box.right, x + 1);
    box.top = Math.min(box.top, y); box.bottom = Math.max(box.bottom, y + 1);
  }
  if (!canPatch(changed.length, box)) return null;
  return { changed, box };
};

const findPictures = (ground: GroundKinds, before: Uint16Array, after: Uint16Array, changed: number[]): Map<number, readonly Uint8Array[]> | null => {
  const known = pictures.get(ground) ?? new Map<number, readonly Uint8Array[]>();
  const needed = new Set(changed.map((cell) => pictureKey(after, cell)));
  for (const cell of changed) {
    const picture = pictureAt(ground, cell);
    if (!picture) return null;
    known.set(pictureKey(before, cell), picture);
  }
  for (const key of known.keys()) needed.delete(key);
  for (let cell = 0; needed.size && cell < ROOM_CELLS; cell += 1) {
    const key = pictureKey(before, cell);
    if (!needed.has(key)) continue;
    const picture = pictureAt(ground, cell);
    if (!picture) return null;
    known.set(key, picture);
    needed.delete(key);
  }
  if (needed.size) return null;
  pictures.set(ground, known);
  return known;
};

const putPicture = (ground: GroundKinds, cell: number, picture: readonly Uint8Array[]): void => {
  const first = startOf(cell, ground.width);
  tileBytes(ground).forEach(([data, channels], at) => {
    const own = picture[at], stride = TILE_PX * channels;
    if (!own) return;
    for (let row = 0; row < TILE_PX; row += 1) {
      data.set(own.subarray(row * stride, (row + 1) * stride), (first + row * ground.width) * channels);
    }
  });
};

const patchRoomBlocks = (ground: GroundKinds, before: Uint16Array, after: Uint16Array): CellBox | null => {
  if (before.length !== ROOM_CELLS * 2 || after.length !== before.length || ground.wallInks !== ground.clean) return null;
  const changes = blockChanges(before, after);
  if (!changes) return null;
  const { box, changed } = changes, known = findPictures(ground, before, after, changed);
  if (!known) return null;
  for (const cell of changed) {
    const picture = known.get(pictureKey(after, cell));
    if (picture) putPicture(ground, cell, picture);
    before[cell] = after[cell] ?? 0;
  }
  return box;
};

export { patchRoomBlocks };
