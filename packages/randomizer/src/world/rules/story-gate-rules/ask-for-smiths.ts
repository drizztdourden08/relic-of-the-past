/* @layer shared-game @kind logic */
import { STORY_EVENT } from '../../events/story-events.constants';
import type { World } from '../../world.type';
import { allOf } from '../combinators';
import { compileRule } from '../rule-eval';
import { any, has } from '../rule-node-build';
import { storyGatesOf } from '../rule-options/story-gates-of';
import { PYRAMID_WALL_BLOWN, PYRAMID_WALL_EXIT } from './ask-for-smiths.constants';

const askForSmiths = (world: World): World => {
  const { bombShop, bombShopAsksSmiths } = storyGatesOf(world);
  const existing = world.rules.get(PYRAMID_WALL_EXIT);
  if (existing === undefined || bombShop !== 'crystals' || !bombShopAsksSmiths) return world;
  world.rules.set(PYRAMID_WALL_EXIT, allOf(existing, compileRule(any(has(PYRAMID_WALL_BLOWN), has(STORY_EVENT.smithsReunited)))));
  return world;
};

export { askForSmiths };
