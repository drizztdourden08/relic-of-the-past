/* @layer renderer-components @kind logic */
import type { StudioReplacement } from '../SpriteStudio.type';
import { samePixels } from './same-pixels';
import type { StudioArt } from './studio-art.type';

const changedOf = <T extends ArrayLike<number | string>>(draft: Record<string, T>, game: Record<string, T>): Record<string, T> =>
  Object.fromEntries(Object.entries(draft).filter(([id, value]) => !samePixels(value, game[id])));

const replacementOf = (target: string, draft: StudioArt, game: StudioArt): StudioReplacement => {
  const rows = changedOf(draft.rows, game.rows);
  return {
    target,
    cells: changedOf(draft.cells, game.cells),
    palettes: Object.fromEntries(Object.entries(rows).map(([id, row]) => [id, row.slice(1)])),
  };
};

export { replacementOf };
