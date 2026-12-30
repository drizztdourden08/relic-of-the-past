/* @layer bridge-wasm @kind logic */
import { riseAt } from '../surface-at';
import { valueAt } from '../value-at';
import { cellInside } from './box-of-thing';
import { layLedge } from './lay-ledge';
import { PLATEAU } from './snow-things.constants';
import type { ThingColumn } from './snow-things.type';

const layPlateauColumn = (column: ThingColumn): void => {
  const { work: { draft, owners, rules }, number, found, profile: { tops, low, peak }, x } = column;
  for (let y = valueAt(tops, x); y <= low; y += 1) {
    const cell = cellInside(draft, found.x + x, found.y + y);
    if (cell < 0 || owners[cell] !== number) continue;
    if (riseAt(draft.scene, cell) > peak * PLATEAU.share) {
      rules.lay(cell, PLATEAU.depth);
      continue;
    }
    layLedge(column, y, cell);
  }
};

export { layPlateauColumn };
