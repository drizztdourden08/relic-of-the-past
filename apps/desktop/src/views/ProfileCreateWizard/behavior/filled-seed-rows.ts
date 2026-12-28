/* @layer renderer-components @kind logic */
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';

const filledSeedRows = (rows: readonly FactsPanelFact[], drawnSeed: string | null): FactsPanelFact[] =>
  rows.flatMap((row) => {
    if (row.value !== '') return [row];
    return drawnSeed === null ? [] : [{ label: row.label, value: drawnSeed }];
  });

export { filledSeedRows };
