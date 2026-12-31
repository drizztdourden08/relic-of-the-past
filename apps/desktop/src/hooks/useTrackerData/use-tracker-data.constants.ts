/* @layer renderer-lib @kind constants */
import type { CheckId, CheckStatus, FilterState, GroupDimension, ItemId } from '@rotp/game-data';
import type { LocationStatus } from '@drizztdourden08/brock-randomizer/tracker';

const EMPTY_FILTER: FilterState = { searchQuery: '', activeFacets: [], tagMode: 'any' };
const DEFAULT_GROUPING: GroupDimension[] = ['world', 'dungeon'];
const AREAS_ONLY: GroupDimension[] = ['area'];
const NO_GROUPS: readonly string[] = [];
const NO_ITEMS: ReadonlySet<ItemId> = new Set();
const NO_COMPLETED: ReadonlySet<CheckId> = new Set();
const NO_CHECKS: ReadonlySet<string> = new Set();
const FIRST_PALACE_BIT = 0x8000;
const NO_TRICKS: ReadonlyMap<string, string> = new Map();
const NO_STEPS: ReadonlyMap<string, string> = new Map();
const CHECK_STATUS_OF: Readonly<Record<LocationStatus, CheckStatus>> = {
  checked: 'completed', available: 'reachable', blocked: 'blocked',
};

export {
  AREAS_ONLY, CHECK_STATUS_OF, DEFAULT_GROUPING, EMPTY_FILTER, FIRST_PALACE_BIT, NO_CHECKS, NO_COMPLETED, NO_GROUPS, NO_ITEMS, NO_STEPS, NO_TRICKS,
};
