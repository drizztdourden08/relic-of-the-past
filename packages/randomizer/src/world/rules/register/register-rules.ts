/* @layer shared-game @kind logic */
import { buildAlwaysAllowEntries, buildItemRuleEntries } from '../tables/item-rules';
import { registerBunnyRules } from '../bunny';
import { registerMinigamePrices, registerMinigameSlots } from '../minigame-rules';
import { registerPriceRules } from '../prices';
import { registerPondDemandRules } from '../pond-demands';
import { seedValuesOfWorld } from '../seed-values';
import { applyEntry } from './apply-entry';
import { closeCoverage } from './close-coverage';
import { openShopSlots } from './open-shop-slots';
import { ruleTablesOf } from './rule-tables-of';
import type { World } from '../../world.type';
import type { RuleCoverageReport } from '../rules.type';

const registerRules = (world: World): RuleCoverageReport => {
  const exitNames = new Set<string>();
  for (const region of world.regions.values()) {
    for (const exit of region.exits) exitNames.add(exit.name);
  }
  for (const table of ruleTablesOf(world)) {
    for (const entry of table) applyEntry(world, exitNames, entry);
  }
  registerMinigameSlots(world);
  registerBunnyRules(world);
  for (const entry of buildItemRuleEntries(world)) {
    if (!world.locationsByKey.has(entry.location)) continue;
    const before = world.itemRules.get(entry.location);
    const { allowed } = entry;
    world.itemRules.set(entry.location, before === undefined ? allowed : (item) => before(item) && allowed(item));
  }
  for (const entry of buildAlwaysAllowEntries(world)) {
    if (!world.locationsByKey.has(entry.location)) continue;
    world.alwaysAllow.set(entry.location, entry.rule);
  }
  const exits = closeCoverage(exitNames, world.rules);
  openShopSlots(world);
  const locations = closeCoverage(world.locationsByKey.keys(), world.locationRules);
  closeCoverage(world.eventsByKey.keys(), world.eventRules);
  registerPriceRules(world);
  registerPondDemandRules(world);
  registerMinigamePrices(world);
  for (const [key, value] of seedValuesOfWorld(world)) world.seedValues.set(key, value);
  return {
    ruledExits: exits.ruled,
    openExits: exits.open,
    ruledLocations: locations.ruled,
    openLocations: locations.open,
  };
};

export { registerRules };
