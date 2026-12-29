/* @layer shared-game @kind logic */
import type { OptionHead, OptionRange, OptionSeed } from '../options.type';

const rangeSeed = (head: OptionHead, range: OptionRange, baseline: number): OptionSeed =>
  ({ ...head, kind: 'range', implementation: 'active', range, sourceDefault: baseline, baseline, locked: false });

export { rangeSeed };
