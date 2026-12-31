/* @layer renderer-app @kind types */
import type { RuleLines, RulePeople, RuleRooms } from '@rotp/mod-rules';
import type { FoundMod } from '@rotp/mods';

interface ModWorld {
  mods: readonly FoundMod[];
  taken: Readonly<Record<string, number>>;
  isSeed: boolean;
}

interface WorldNumbers {
  lines: RuleLines;
  people: RulePeople;
  rooms: RuleRooms;
}

export type { ModWorld, WorldNumbers };
