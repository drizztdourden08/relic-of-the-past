/* @layer renderer-components @kind logic */
import type { FlyingTileCard, LevelLegendProps } from '../FlyingTilesPicker.type';

const levelsOf = (cards: readonly FlyingTileCard<string>[]): LevelLegendProps['levels'] =>
  [...new Map(cards.map(({ level, marks }) => [marks, { level, marks }])).values()].sort((a, b) => a.marks - b.marks);

export { levelsOf };
