/* @layer shared-game @kind logic */
import { getCheck } from '@rotp/game-data';
import { namedText } from '../../options/named-text';
import type { PricedEntry } from '../../rules/rules.type';

const pricedEntryLabel = ({ kind, target }: PricedEntry): string =>
  (kind === 'exit'
    ? namedText('randomizer-rotp:pond.name.cursed', target)
    : namedText(`record-checks:${target}.name`, getCheck(target).name));

export { pricedEntryLabel };
