/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { ITEM } from '../../item-ids';
import { FALSE, all, has, region } from '../rule-node-build';
import type { RuleNode } from '../rule-node.type';
import type { World } from '../../world.type';

const onFootIn = (world: World, id: RegionId): RuleNode => {
  const place = world.regions.get(id);
  if (place === undefined) return FALSE;
  return place.isLightWorld ? region(id) : all(region(id), has(ITEM.moonPearl));
};

export { onFootIn };
