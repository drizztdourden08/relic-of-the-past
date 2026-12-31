/* @layer tests @kind helper */
import { ITEM, REGION } from '@rotp/randomizer';
import type { CollectionState, Region, World } from '@rotp/randomizer';

const CATCHING_REGIONS = ['region-002', 'region-102'] as const;

const placeOf = (id: Region['id']): Region =>
  ({ id, name: id, type: 'light', locations: [], events: [], exits: [], entrances: [], isLightWorld: true, isDarkWorld: false });

const regionsOf = (catching: boolean): World['regions'] =>
  new Map((catching ? CATCHING_REGIONS : []).map((id) => [id, placeOf(id)]));

const worldWith = (catching: boolean): World => ({
  start: REGION.start,
  sweepsEvents: true,
  regions: regionsOf(catching),
  locationsByKey: new Map(),
  eventsByKey: new Map(),
  dungeons: new Map(),
  options: {
    keyDropShuffle: false,
    pondLocations: [],
    pondPrizeLocations: [],
    medallions: { mire: ITEM.bombos, turtleRock: ITEM.bombos },
  },
  rules: new Map(),
  locationRules: new Map(),
  eventRules: new Map(),
  itemRules: new Map(),
  alwaysAllow: new Map(),
  placedItems: new Map(),
  seedValues: new Map(),
  readOption: () => false,
  getRule: () => undefined,
  getLocationRule: () => undefined,
  getEventRule: () => undefined,
  getItemRule: () => () => true,
  isBeaten: () => false,
});

const stateWith = (bottles: number, atSeller: boolean, catching = false): CollectionState => ({
  world: worldWith(catching),
  progItems: new Map(),
  reachableRegions: new Set(),
  staleReachability: false,
  has: (item) => (item === ITEM.bugCatchingNet ? catching : bottles > 0),
  hasAny: () => bottles > 0,
  count: () => 0,
  countGroup: () => bottles,
  hasGroup: () => bottles > 0,
  collect: () => undefined,
  remove: () => undefined,
  canReachRegion: (region) => (region === REGION.potionSeller ? atSeller : catching),
});

export { stateWith };
