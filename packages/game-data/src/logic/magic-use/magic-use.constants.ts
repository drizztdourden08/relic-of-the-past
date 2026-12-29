/* @layer shared-game @kind constants */
import type { MagicCost, MagicLevel } from './magic-use.type';

const ROD_COST: MagicCost = { start: [16, 8, 4] };
const MEDALLION_COST: MagicCost = { start: [32, 16, 8] };
const SMALL_COST: MagicCost = { start: [8, 4, 2] };

const MAGIC_COSTS: Readonly<Record<string, MagicCost>> = {
  'fire-rod': ROD_COST,
  'ice-rod': ROD_COST,
  bombos: MEDALLION_COST,
  ether: MEDALLION_COST,
  quake: MEDALLION_COST,
  'magic-powder': SMALL_COST,
  somaria: SMALL_COST,
  lamp: { start: [4, 2, 2], trueQuarter: { start: 1, drain: null } },
  byrna: { start: [16, 8, 4], drain: { amount: [4, 2, 1], frames: [24, 24, 24] } },
  cape: {
    start: [0, 0, 0],
    drain: { amount: [1, 1, 1], frames: [4, 8, 8] },
    trueQuarter: { start: 0, drain: { amount: 1, frames: 16 } },
  },
};

const QUARTER_LEVEL: MagicLevel = 2;

export { MAGIC_COSTS, QUARTER_LEVEL };
