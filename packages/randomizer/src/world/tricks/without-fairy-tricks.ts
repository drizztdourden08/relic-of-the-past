/* @layer shared-game @kind logic */
import { itemPowerOfValues } from '../item-power/item-power-from-snapshot';
import { FAIRY_TRICKS } from './fairy-tricks.constants';
import type { PartialOptionValues } from '../options.type';
import type { LogicTrickId } from './trick-logic.type';

const withoutFairyTricks = (tricks: readonly LogicTrickId[], values: PartialOptionValues): readonly LogicTrickId[] =>
  (itemPowerOfValues(values).catchFairies ? tricks : tricks.filter((trick) => !FAIRY_TRICKS.includes(trick)));

export { withoutFairyTricks };
