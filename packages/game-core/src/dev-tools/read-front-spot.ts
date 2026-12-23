/* @layer bridge-wasm @kind logic */
import { FACINGS } from './dev-tools.constants';
import type { DevCore, FrontSpot } from './dev-tools.type';
import { readTeleportReport } from './read-teleport-report';

const FACING_MASK = 3;
const LOWER_LAYER_BIT = 4;

/** Decodes the answer of an "in front of" export: facing and floor in the value, the spot in the report. */
const readFrontSpot = (core: DevCore, value: number): FrontSpot => {
  const found = value >= 0;
  const report = readTeleportReport(core, found ? 0 : value);
  return {
    report,
    at: found ? report.suggestion : null,
    facing: FACINGS[value & FACING_MASK] ?? 'up',
    layer: found && (value & LOWER_LAYER_BIT) !== 0 ? 'lower' : 'upper',
  };
};

export { readFrontSpot };
