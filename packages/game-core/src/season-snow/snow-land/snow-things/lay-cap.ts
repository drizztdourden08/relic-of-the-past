/* @layer bridge-wasm @kind logic */
import { driftNoise } from '../drift-noise';
import { softStep } from '../soft-step';
import { valueAt } from '../value-at';
import { cellInside } from './box-of-thing';
import { layLedge } from './lay-ledge';
import { CAP, DEEPEST_ON, ROUND, WANDER } from './snow-things.constants';
import type { ThingColumn } from './snow-things.type';

interface CapLine {
  round: number;
  bottom: number;
  thick: number;
  tall: number;
}

const capLine = ({ work: { draft }, found, profile, x }: ThingColumn): CapLine => {
  const { left, right, high, low, tops, evened } = profile, half = Math.max(1, (right - left + 1) / 2), tall = low - high + 1, aside = (x - (left + right) / 2) / half;
  const round = Math.sqrt(Math.max(0, 1 - aside * aside * ROUND.squash)), deep = Math.min(tall * CAP.share, CAP.least + half * CAP.perHalf, CAP.most);
  const wander = (driftNoise(found.x + x + draft.home[0], found.y + draft.home[1], WANDER.size, WANDER.turn) - 0.5) * WANDER.share;
  const bottom = Math.max(valueAt(tops, x) + 1, valueAt(evened, x) + deep * (ROUND.edge + ROUND.middle * round) + wander);
  return { round, bottom, tall, thick: Math.min(CAP.thickest, CAP.thinLeast + half * CAP.perHalfThick) };
};

const layCapColumn = (column: ThingColumn): void => {
  const { work: { draft, owners, rules }, number, found, profile: { tops, low }, x } = column, top = valueAt(tops, x), { round, bottom, thick, tall } = capLine(column);
  for (let y = top; y <= low; y += 1) {
    const cell = cellInside(draft, found.x + x, found.y + y);
    if (cell < 0 || owners[cell] !== number) continue;
    if (y <= bottom && y - top < tall * DEEPEST_ON) {
      rules.lay(cell, Math.max(1, thick * (ROUND.thickEdge + ROUND.thickMiddle * round) * softStep(ROUND.from, ROUND.to, bottom - y + ROUND.lift)));
      continue;
    }
    layLedge(column, y, cell);
  }
};

export { layCapColumn };
