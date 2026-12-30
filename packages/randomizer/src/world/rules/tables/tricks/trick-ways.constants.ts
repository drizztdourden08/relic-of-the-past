/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import { allOf, hasItem } from '../../combinators';
import { bombs } from '../../helper-rules';
import { FAIRY_WAYS } from './fairy-ways.constants';
import { HOVER_WAYS } from './hover-ways.constants';
import type { TrickWay } from './trick-way.type';

const TRICK_WAYS: readonly TrickWay[] = [
  ...HOVER_WAYS,
  ...FAIRY_WAYS,
  { trick: 'ow-boots-clip', kind: 'exit', target: 'Bat Cave Drop Ledge', needs: hasItem(ITEM.pegasusBoots) },
  {
    trick: 'bomb-jump', kind: 'exit', target: 'Skull Woods First Section Bomb Jump',
    needs: allOf(bombs(), hasItem(ITEM.moonPearl)),
  },
];

export { TRICK_WAYS };
