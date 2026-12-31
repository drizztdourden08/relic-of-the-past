/* @layer bridge-wasm @kind logic */
import { armSeenEvents, getProfileId } from '@rotp/game-core';
import { settledLocationsOf } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import { checkOfLocation } from './check-of-location';
import { onItemSeen } from './on-item-seen';
import { stopTelling } from './stop-telling';
import { tellLine } from './tell-line';
import { tellRoomHints } from './tell-room-hints';
import { toldMemory } from './told-memory';
import { toldRoundState } from './told-round-state';
import type { SeedLines } from './told.type';
import { watchOpened } from './watch-opened';

const startTelling = (placement: Placement, lines: SeedLines): void => {
  stopTelling();
  const profileId = getProfileId();
  if (profileId === null) return;
  const { seed } = placement;
  const { open, add } = useToldStore.getState();
  open(seed, toldMemory.read(profileId, seed));
  add({ named: settledLocationsOf(placement).map(checkOfLocation) });
  const stopKeeping = useToldStore.subscribe(({ named, kinds, looks, isFinished }) =>
    toldMemory.keep(profileId, seed, { named, kinds, looks, isFinished }));
  toldRoundState.round = { placement, stops: [stopKeeping, ...watchOpened()] };
  const tellsOf = new Map(lines.flatMap(({ messageId, tells }) => (tells === undefined ? [] : [[messageId, tells] as const])));
  armSeenEvents({
    onSeen: onItemSeen,
    onSaid: (messageId) => {
      const tells = tellsOf.get(messageId);
      if (tells !== undefined) tellLine(tells);
    },
  });
  tellRoomHints();
};

export { startTelling };
