/* @layer shared-game @kind types */
import type { BossSpots } from '../../boss-spots/boss-spots.type';
import type { CapacityProfile } from '../../capacity/capacity-profile.type';
import type { MinigameWorld } from '../../minigames/world-part';
import type { ItemKey } from '../../item-ids';
import type { LocationKey } from '../../location-key';
import type { PondVanillaSlots } from '../../pond/pond-vanilla-slots';
import type { World } from '../../world.type';

interface LockedScopeInput {
  includeNpcChecks: boolean;
  includeWorldItems: boolean;
  keptLocations: ReadonlySet<LocationKey>;
  capacity: CapacityProfile;
  deliverableNpcLocations?: ReadonlySet<LocationKey>;
  deliverableWorldLocations?: ReadonlySet<LocationKey>;
  pondSlots?: PondVanillaSlots;
  minigames?: MinigameWorld;
}

interface LockedVanillaInput {
  world: World;
  lockedDrops: ReadonlySet<LocationKey>;
  lockedScope: ReadonlySet<LocationKey>;
  lockedPondGrants: ReadonlyMap<LocationKey, ItemKey>;
  lockedCapacity: ReadonlySet<LocationKey>;
  bossSpots: BossSpots | undefined;
}

export type { LockedScopeInput, LockedVanillaInput };
