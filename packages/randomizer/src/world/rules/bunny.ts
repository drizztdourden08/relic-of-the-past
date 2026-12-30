/* @layer shared-game @kind logic */
import { ITEM } from '../item-ids';
import { BUNNY_ACCESSIBLE_LOCATIONS, NO_RABBIT_CROSSES } from './tables/bunny-lists';
import { revivalRuleOf } from './tables/tricks';
import { REGION } from '../region-ids.constants';
import { bunnyImpassableRegionIds } from '../world-from-records';
import {
  allOf, always, anyOf, canReach, exitRule as registeredExitRule, hasItem,
} from './combinators';
import type { CheckId, RegionId } from '@rotp/game-data';
import type { Exit, Region } from '../region.type';
import type { World, Rule } from '../world.type';
import type { PlainRules } from './rules.type';

const suppressionItem: Rule = hasItem(ITEM.moonPearl);

const canUseExit = (exit: Exit): Rule => allOf(canReach(exit.source), registeredExitRule(exit.name));

const plainRulesOf = (world: World): PlainRules => {
  const crossed = [...bunnyImpassableRegionIds(), ...NO_RABBIT_CROSSES].flatMap((id) => world.regions.get(id) ?? []);
  const ruled = [...crossed.flatMap(({ exits }) => exits), ...world.regions.get(REGION.mountainShop)?.entrances ?? []];
  return new Map(ruled.map(({ name }) => [name, world.rules.get(name) ?? always]));
};

const mixedRegionRule = (world: World, region: Region, plain: PlainRules): Rule => {
  const options: Rule[] = [suppressionItem];
  const seen = new Set<RegionId>([region.id]);
  const queue: Array<[Region, Rule[]]> = [[region, []]];
  while (queue.length > 0) {
    const [current, path] = queue.shift() as [Region, Rule[]];
    for (const entrance of current.entrances) {
      const from = world.regions.get(entrance.source);
      if (from === undefined || seen.has(from.id)) continue;
      seen.add(from.id);
      const newPath = [...path, plain.get(entrance.name) ?? registeredExitRule(entrance.name)];
      if (!from.isLightWorld) continue;
      if (from.isDarkWorld) {
        queue.push([from, newPath]);
      } else {
        const reach = canUseExit(entrance);
        options.push(allOf(reach, ...newPath));
      }
    }
  }
  return anyOf(...options);
};

const bunnyRegionRule = (world: World, region: Region, plain: PlainRules): Rule => {
  const asLink = region.isLightWorld ? mixedRegionRule(world, region, plain) : suppressionItem;
  const revived = revivalRuleOf(world, region.id);
  return revived === undefined ? asLink : anyOf(asLink, revived);
};

const addRule = (map: Map<string, Rule>, name: string, rule: Rule): void => {
  const existing = map.get(name);
  map.set(name, existing === undefined ? rule : allOf(existing, rule));
};

const ruleImpassableExits = (world: World, plain: PlainRules): void => {
  for (const id of [...bunnyImpassableRegionIds(), ...NO_RABBIT_CROSSES]) {
    if (id === REGION.mountainShop) continue;
    const region = world.regions.get(id);
    if (region === undefined) throw new Error(`unknown impassable region: ${id}`);
    if (!region.isDarkWorld) continue;
    const rule = bunnyRegionRule(world, region, plain);
    for (const exit of region.exits) addRule(world.rules, exit.name, rule);
  }
};

const ruleMountainShopEntrance = (world: World, plain: PlainRules): void => {
  const shop = world.regions.get(REGION.mountainShop);
  const shopEntrance = shop?.entrances[0];
  if (shop !== undefined && shop.isDarkWorld && shopEntrance !== undefined) {
    addRule(world.rules, shopEntrance.name, bunnyRegionRule(world, shop, plain));
  }
};

const ruleDarkWorldContents = (world: World, plain: PlainRules): void => {
  for (const region of world.regions.values()) {
    if (!region.isDarkWorld || region.entrances.length === 0) continue;
    if (region.locations.length === 0 && region.events.length === 0) continue;
    const rule = bunnyRegionRule(world, region, plain);
    for (const location of region.locations) {
      if (BUNNY_ACCESSIBLE_LOCATIONS.has(location.key as CheckId)) continue;
      addRule(world.locationRules, location.key, rule);
    }
    for (const event of region.events) {
      if (BUNNY_ACCESSIBLE_LOCATIONS.has(event.key)) continue;
      addRule(world.eventRules, event.key, rule);
    }
  }
};

const registerBunnyRules = (world: World): void => {
  const plain = plainRulesOf(world);
  ruleImpassableExits(world, plain);
  ruleMountainShopEntrance(world, plain);
  ruleDarkWorldContents(world, plain);
};

export { registerBunnyRules };
