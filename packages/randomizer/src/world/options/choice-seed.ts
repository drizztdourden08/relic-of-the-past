/* @layer shared-game @kind logic */
import type { OptionChoice, OptionHead, OptionSeed } from '../options.type';

const choiceSeed = (
  head: OptionHead, choices: readonly OptionChoice[], baseline: string, sourceDefault: string = baseline,
): OptionSeed => ({ ...head, kind: 'choice', implementation: 'active', choices, sourceDefault, baseline, locked: false });

export { choiceSeed };
