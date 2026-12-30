/* @layer shared-game @kind logic */
import { anyOf, hasKeys } from '../combinators';
import { BIG_DOORS_WAIT } from './key-order-flags.constants';
import type { ItemId } from '@rotp/game-data';
import type { Rule } from '../../world.type';

const sureWith = (key: ItemId, count: number): Rule => anyOf(BIG_DOORS_WAIT, hasKeys(key, count));

export { sureWith };
