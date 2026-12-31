/* @layer bridge-wasm @kind logic */
import { CREST_ROWS, SORT } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';

const trimCrests = ({ width, height, sorts, isTrimmed }: SnowDraft): void => {
  for (let x = 0; x < width; x += 1) {
    let run = 0;
    for (let y = 0; y < height; y += 1) {
      const cell = y * width + x;
      run = sorts[cell] === SORT.standing ? run + 1 : 0;
      if (run <= CREST_ROWS) continue;
      sorts[cell] = SORT.none;
      isTrimmed[cell] = 1;
    }
  }
};

export { trimCrests };
