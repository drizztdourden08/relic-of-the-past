/* @layer shared-game @kind constants */
import type { RegionId } from '@rotp/game-data';
import { STORY_EVENT } from '../../events';
import { ITEM } from '../../item-ids';
import { all, any, has, region } from '../rule-node-build';
import type { RuleNode } from '../rule-node.type';

const LIGHT_WORLD: RegionId = 'region-002';
const THIEVES_TOWN: RegionId = 'region-186';

const OUTDOORS = region(LIGHT_WORLD);
const STRANDED_FISH = all(OUTDOORS, has(STORY_EVENT.floodgateLeverPulled));

const RIDDLE_ANSWERS = {
  cucco: OUTDOORS,
  crab: OUTDOORS,
  redRupee: STRANDED_FISH,
  fish: STRANDED_FISH,
  octoballoon: all(OUTDOORS, has(ITEM.flippers)),
  zol: any(all(OUTDOORS, has(ITEM.magicPowder)), all(region(THIEVES_TOWN), has(ITEM.moonPearl))),
  squirrel: OUTDOORS,
  fakeSword: OUTDOORS,
  apple: all(OUTDOORS, has(ITEM.pegasusBoots)),
  buzzblob: OUTDOORS,
} as const satisfies Record<string, RuleNode>;

const RIDDLE_NODES: readonly RuleNode[] = Object.values(RIDDLE_ANSWERS);

export { RIDDLE_NODES };
