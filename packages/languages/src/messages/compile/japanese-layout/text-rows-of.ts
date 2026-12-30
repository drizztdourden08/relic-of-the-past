/* @layer shared-game @kind logic */
import { BLANK_TILE, SCREEN_COLUMNS, SECOND_SCREEN, TEXT_MAP } from './japanese-layout.constants';
import { stripesOf } from './stripes-of';
import { MAP_WORDS } from './text-rows-of.constants';

const textRowsOf = (bytes: Uint8Array): ((row: number, screen?: number) => number[]) => {
  const map = new Uint16Array(MAP_WORDS).fill(BLANK_TILE);
  stripesOf(bytes).forEach(({ address, isVertical, repeats, words }) => {
    const count = repeats > 0 ? Math.ceil(repeats / 2) : words.length;
    for (let i = 0; i < count; i += 1) {
      const at = address - TEXT_MAP + i * (isVertical ? SCREEN_COLUMNS : 1);
      if (at >= 0 && at < MAP_WORDS) map[at] = words[repeats > 0 ? 0 : i] ?? BLANK_TILE;
    }
  });
  return (row, screen = 0) => {
    const at = screen * SECOND_SCREEN + row * SCREEN_COLUMNS;
    return [...map.subarray(at, at + SCREEN_COLUMNS)];
  };
};

export { textRowsOf };
