/* @layer shared-storage @kind logic */
import type { ExtractedTarget } from '@rotp/asset-extraction';
import type { GameCells } from '../check/sprite-check.type';

const gameCellsOf = (art: ReadonlyMap<string, ExtractedTarget>): GameCells => (target, cell) =>
  art.get(target)?.cells.find(({ id }) => id === cell)?.pixels ?? null;

export { gameCellsOf };
