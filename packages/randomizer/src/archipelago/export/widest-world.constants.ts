/* @layer shared-game @kind constants */
import { CANONICAL_SLOTS } from '../../world/shops/shop-slot-facts';
import { MAX_SHOP_SLOT_DEPTH } from '../../world/shops/shop-slots';
import { DEFAULT_STORY_GATES } from '../../world/story-gates/story-gates.constants';
import { RIDDLE_COUNT } from '../../world/gba';
import type { SeedGba } from '../../world/gba';
import type { Flying } from '../../world/flying';
import type { ShopScope } from '../../world/shops/shop-scope.type';
import type { StoryGateSetting } from '../../world/story-gates/story-gate.type';

const WIDEST_SHOP_SCOPE: ShopScope = {
  mode: 'custom',
  enabled: CANONICAL_SLOTS.map((_slot, index) => index),
  slotCount: CANONICAL_SLOTS.length,
  depth: MAX_SHOP_SLOT_DEPTH,
  seed: 'archipelago',
};

const WIDEST_FLYING: Flying = {
  bothWorlds: true, crossesOnceBeen: false, needsPearl: false, rabbitCalls: true,
  light: { landings: [], onlyBeen: false }, dark: { landings: [], onlyBeen: false },
};

const WIDEST_GBA: SeedGba = { technique: 'pool', beeShop: true, riddles: Array.from({ length: RIDDLE_COUNT }, (_unused, index) => index + 1) };

const WIDEST_STORY_GATES: StoryGateSetting = { ...DEFAULT_STORY_GATES, pedestal: 'lightWorldDungeons' };

export { WIDEST_FLYING, WIDEST_GBA, WIDEST_SHOP_SCOPE, WIDEST_STORY_GATES };
