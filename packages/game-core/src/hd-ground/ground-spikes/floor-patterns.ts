/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK, FLOOR_ATTRIBUTE, LEAST_WINDOWS, MOST_FLOORS, PATTERN_TILES } from './ground-spikes.constants';
import type { FloorLayer, FloorPattern, TileBox } from './ground-spikes.type';
import { isInBox } from './is-in-box';

const spotOf = (cell: number, cols: number): number => (Math.floor(cell / cols) % PATTERN_TILES) * PATTERN_TILES + ((cell % cols) % PATTERN_TILES);

const mostOf = (counts: ReadonlyMap<number, number> | undefined): number => [...(counts ?? [])].reduce((most, one) => (one[1] > most[1] ? one : most), [0, 0])[0];

const windowsIn = (isHere: Uint8Array, cols: number): number => {
  const down = new Uint8Array(cols);
  let windows = 0;
  for (let cell = 0, across = 0; cell < isHere.length; cell += 1) {
    const col = cell % cols;
    if (col === 0) across = 0;
    down[col] = isHere[cell] ? (down[col] ?? 0) + 1 : 0;
    across = (down[col] ?? 0) >= PATTERN_TILES ? across + 1 : 0;
    if (across >= PATTERN_TILES) windows += 1;
  }
  return windows;
};

const patternIn = (words: Uint16Array, isFree: Uint8Array, cols: number): FloorPattern => {
  const counts = Array.from({ length: PATTERN_TILES * PATTERN_TILES }, () => new Map<number, number>());
  words.forEach((word, cell) => {
    const count = counts[spotOf(cell, cols)];
    if (isFree[cell]) count?.set(word, (count.get(word) ?? 0) + 1);
  });
  const most = counts.map(mostOf);
  return { words: most, isHere: isFree.map((free, cell) => (free && words[cell] === most[spotOf(cell, cols)] ? 1 : 0)) };
};

const floorPatterns = ({ words, attributes, cols }: FloorLayer, box: TileBox): FloorPattern[] => {
  const found: FloorPattern[] = [];
  let isFree = Uint8Array.from(words, (word, cell) => (isInBox(box, cell, cols) && (attributes[word & ATTRIBUTE_MASK] ?? 0) === FLOOR_ATTRIBUTE ? 1 : 0));
  for (let round = 0; round < MOST_FLOORS; round += 1) {
    const pattern = patternIn(words, isFree, cols), { isHere } = pattern;
    if (windowsIn(isHere, cols) >= LEAST_WINDOWS) found.push(pattern);
    isFree = isFree.map((free, cell) => (free && !isHere[cell] ? 1 : 0));
  }
  return found;
};

export { floorPatterns, spotOf };
