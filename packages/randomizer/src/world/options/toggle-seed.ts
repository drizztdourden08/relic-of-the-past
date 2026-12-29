/* @layer shared-game @kind logic */
import type { OptionHead, OptionSeed } from '../options.type';

const toggleSeed = (head: OptionHead, baseline: boolean): OptionSeed =>
  ({ ...head, kind: 'toggle', implementation: 'active', sourceDefault: baseline, baseline, locked: false });

export { toggleSeed };
