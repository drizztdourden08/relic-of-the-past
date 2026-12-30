/* @layer shared-game @kind types */
import type { RuleNode, RuleOptionKey, RuleOptionValue } from '../../world/rules/rule-node.type';
import type { SeedValue } from '../../world/world.type';
import type { OptionValue } from '../../world/options.type';
import type { FillWorld } from '../../world/fill/fill-world.type';
import type { LocationKey } from '../../world/location-key';
import type { PrizePlan } from '../../world/dungeon-prizes';

type ItemClass = 'progression' | 'progression_skip_balancing' | 'useful' | 'filler' | 'trap';

interface CapacityFamilyData {
  mode: string;
  ladder: readonly number[];
  vanillaRung: number;
  startTier: number;
  jumpItems: readonly string[];
  progressiveItem: string;
  planJumps: readonly number[];
}

interface PrimitiveData {
  families: Record<'explosives' | 'projectiles' | 'meter' | 'wallet', CapacityFamilyData>;
  capacityShop: { region: string; price: number };
  meterHalf: string;
  meterQuarter: string;
  meterItems: readonly string[];
  bottles: readonly string[];
  bottleLimit: number;
  hearts: {
    container: string; sanctuary: string; piece: string;
    start: number; containerCap: number; pieceCap: number;
  };
  potionSeller: string;
}


interface RuleChanges {
  exits: Record<string, RuleNode>;
  locations: Record<string, RuleNode>;
  events: Record<string, RuleNode>;
}

interface WorldModel {
  options: Record<string, OptionValue>;
  present: string[];
  locked: Record<string, string>;
  prizes: { vanilla: Record<string, string>; items: string[]; fixed: Record<string, string>; groups: PrizePlan['groups'] };
  pool: Record<string, number>;
  dungeonItems: { item: string; dungeon: string | null; rank: number }[];
  locationDungeon: Record<string, string>;
  classes: Record<string, ItemClass>;
  readings: Record<RuleOptionKey, RuleOptionValue>;
  seedValues: Record<string, SeedValue>;
  tiers: Record<string, readonly string[]>;
  primitives: PrimitiveData;
  forbidden: Record<string, string[]>;
  localItems: string[];
  nonLocalItems: string[];
  fillerItem: string;
  startGear: string[];
  events: string[];
  goalEvent: string;
  passages: Record<string, string>;
  rules: RuleChanges;
}

interface WorldModelInput {
  fillWorld: FillWorld;
  options: Record<string, OptionValue>;
  prizes: PrizePlan;
}

type ItemHalf = Pick<WorldModel, 'pool' | 'dungeonItems' | 'classes' | 'forbidden' | 'localItems' | 'nonLocalItems' | 'fillerItem'>;

interface ItemHalfInput {
  fillWorld: FillWorld;
  fillable: readonly LocationKey[];
  fixedProgression: ReadonlySet<string>;
  read: ReadonlySet<string>;
  locked: Iterable<string>;
}

interface Readings {
  option: (key: string) => string | number | boolean;
  seed: (key: string) => string | number | boolean;
}

type HelperNode = Extract<RuleNode, { op: 'helper' }>;

export type {
  CapacityFamilyData, HelperNode, ItemClass, ItemHalf, ItemHalfInput, PrimitiveData, Readings, RuleChanges, WorldModel, WorldModelInput,
};
