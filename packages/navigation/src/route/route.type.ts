/* @layer bridge-wasm @kind types */
import type { CheckId, ItemId } from '@rotp/game-data';
import type { AtlasCell, AtlasPlaceId } from '@rotp/game-data/world-atlas';
import type { AtlasPassage } from '../atlas';

interface BirdWays {
  fromLight: readonly number[];
  fromDark: readonly number[];
  hearsRabbit: boolean;
}

interface Possessions {
  items: ReadonlySet<ItemId>;
  done: ReadonlySet<CheckId>;
  areaBits: ArrayLike<number>;
  openDoors: ReadonlySet<string>;
  keys: ReadonlyMap<number, number>;
  bigKeys: ReadonlySet<number>;
  cameFrom: AtlasPlaceId | null;
  sees: boolean;
  stage: number;
  rupees: number;
  hasFollower: boolean;
  movesOrnament?: boolean;
  oneLockPerDoor?: boolean;
  tricks?: ReadonlySet<string>;
  deeds?: boolean;
  asLink?: boolean;
  layout?: string | null;
  bird?: BirdWays;
}

interface RouteSpot {
  floor: number;
  row: number;
  column: number;
}

interface RouteLeg {
  place: AtlasPlaceId;
  cells: readonly AtlasCell[];
  exit: AtlasPassage | null;
  jumps: readonly number[];
}

interface OpenLeg {
  place: AtlasPlaceId;
  cells: AtlasCell[];
  exit: AtlasPassage | null;
  jumps: number[];
}

interface Route {
  legs: readonly RouteLeg[];
  cost: number;
}

type RouteAnswer = { kind: 'route'; route: Route } | { kind: 'not-yet' };

interface RouteQuery {
  from: number;
  targets: readonly number[];
  has: Possessions;
}

interface FoundPath {
  nodes: number[];
  by: number[];
  cost: number;
}

export type { BirdWays, FoundPath, OpenLeg, Possessions, Route, RouteAnswer, RouteLeg, RouteQuery, RouteSpot };
