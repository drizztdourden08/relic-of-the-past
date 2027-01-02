/* @layer renderer-app @kind types */
import type { RuleItems, RuleLines, RulePeople, RuleRooms } from '@rotp/mod-rules';
import type { FoundMod } from '@rotp/mods';

interface ModWorld {
  mods: readonly FoundMod[];
  taken: Readonly<Record<string, number>>;
  isSeed: boolean;
}

interface NamedNumbers {
  people: Readonly<Record<string, RulePeople>>;
  items: Readonly<Record<string, RuleItems>>;
}

interface WorldNumbers {
  lines: RuleLines;
  people: RulePeople;
  items: RuleItems;
  rooms: RuleRooms;
}

export type { ModWorld, NamedNumbers, WorldNumbers };
