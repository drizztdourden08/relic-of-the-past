/* @layer shared-game @kind logic */
import { OUTDOOR_REGIONS, flyingExit } from '../flying';
import { compileRule } from './rule-eval';
import { PEARLLESS_GROUND, pearlOrTrick } from './tables/tricks';
import type { Rule, World } from '../world.type';

const BY_BIRD: ReadonlySet<string> = new Set(OUTDOOR_REGIONS.map(flyingExit.call));

const swapIn = <Key>(rules: Map<Key, Rule>, key: Key): void => {
  const rule = rules.get(key);
  if (rule !== undefined) rules.set(key, compileRule(pearlOrTrick(rule.node)));
};

const registerPearllessRules = (world: World): void => {
  if (world.options.tricks?.includes('surf-state') !== true) return;
  for (const region of world.regions.values()) {
    if (!PEARLLESS_GROUND.has(region.id)) continue;
    region.exits.filter(({ name }) => !BY_BIRD.has(name)).forEach(({ name }) => swapIn(world.rules, name));
    region.locations.forEach(({ key }) => swapIn(world.locationRules, key));
    region.events.forEach(({ key }) => swapIn(world.eventRules, key));
  }
};

export { registerPearllessRules };
