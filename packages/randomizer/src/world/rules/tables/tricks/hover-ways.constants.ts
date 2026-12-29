/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import { allOf, hasBigKey, hasItem, hasKeys } from '../../combinators';
import { FINAL_TOWER_SUB_BOSSES } from '../bosses';
import { finalTowerKeys } from '../dungeon-final-tower/final-tower-keys';
import type { TrickWay } from './trick-way.type';

const BOOTS = allOf(hasItem(ITEM.pegasusBoots), hasItem(ITEM.moonPearl));

const HOOKSHOT_CAVE_CHESTS = ['check-093', 'check-094', 'check-096'] as const;

const TRAPPED_CHESTS = ['check-243', 'check-244', 'check-245', 'check-246'] as const;

const HOVER_WAYS: readonly TrickWay[] = [
  ...HOOKSHOT_CAVE_CHESTS.map((target): TrickWay => ({ trick: 'hover', kind: 'location', target, needs: BOOTS })),
  { trick: 'hover', kind: 'exit', target: 'Skull Woods First Section Bomb Jump', needs: BOOTS },
  { trick: 'hover', kind: 'exit', target: 'Ice Palace (East)', needs: BOOTS },
  { trick: 'hover', kind: 'exit', target: 'Turtle Rock Entrance Gap', needs: BOOTS },
  { trick: 'hover', kind: 'exit', target: 'Turtle Rock Entrance Gap Reverse', needs: BOOTS },
  { trick: 'hover', kind: 'exit', target: 'Turtle Rock (Big Chest) (North)', needs: BOOTS },
  { trick: 'hover', kind: 'location', target: 'check-225', needs: allOf(hasBigKey(ITEM.bigKeyTurtleRock), BOOTS) },
  {
    trick: 'hover', kind: 'exit', target: 'Turtle Rock (Trinexx)',
    needs: allOf(hasKeys(ITEM.smallKeyTurtleRock, 6), hasBigKey(ITEM.bigKeyTurtleRock), BOOTS),
  },
  ...TRAPPED_CHESTS.map((target): TrickWay => ({ trick: 'hover', kind: 'location', target, needs: BOOTS })),
  { trick: 'hover', kind: 'exit', target: 'Ganons Tower (Double Switch Room)', needs: allOf(finalTowerKeys(6), BOOTS) },
  { trick: 'hover', kind: 'exit', target: 'Ganons Tower Moldorm Gap', needs: allOf(BOOTS, FINAL_TOWER_SUB_BOSSES.top) },
];

export { HOVER_WAYS };
