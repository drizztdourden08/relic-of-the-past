/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_FLAG } from '@rotp/game-core';
import type { Point, TeleportReport } from '@rotp/game-core';
import { canWalkBack } from './can-walk-back';
import { NO_HOME, NO_PLACE_SPOT } from './collect-drops.constants';
import type { DropCase, DropRun, Stranding } from './collect-drops.type';
import { dropHalt } from './drop-halt';
import { homeSpot } from './home-spot';
import { placeOnScreen } from './place-on-screen';
import { placeSpot } from './place-spot';
import { STOP_TEXTS } from './press-watch.constants';
import { waitForPickup } from './wait-for-pickup';

// A placement without keepSprites reloads the sprites outdoors, which deletes the drops.
const placeFlags = (layer: TeleportReport['layer']): number =>
  TELEPORT_FLAG.keepSprites | (layer === 'upper' ? TELEPORT_FLAG.layerUpper : TELEPORT_FLAG.layerLower);

const goHome = (run: DropRun, { facing, layer }: TeleportReport, home: Point): Stranding | null => {
  const { core, live } = run;
  const halt = dropHalt(run);
  const refusal = halt
    ? STOP_TEXTS[halt]
    : placeOnScreen({ core, live, point: home, facing, flags: placeFlags(layer) });
  return refusal ? { home, reason: refusal } : null;
};

const fetchByPlace = async (run: DropRun, item: DropCase): Promise<Stranding | null> => {
  const { core, live, watch } = run;
  const before = devTeleport.playState(core);
  const home = homeSpot(live, before.world);
  const flags = placeFlags(item.drop.floor);
  const spot = home && placeSpot(run, item.drop, flags);
  if (!home || !spot) {
    item.reason = home ? NO_PLACE_SPOT : NO_HOME;
    return null;
  }
  item.reason = placeOnScreen({ core, live, point: spot, flags }) ?? undefined;
  if (item.reason) return null;
  watch.look();
  item.reason = item.fate === 'ground' ? await waitForPickup(run, item) : undefined;
  const there = devTeleport.playState(core);
  if (there.layer === before.layer && canWalkBack(live, there.world, home)) return null;
  return goHome(run, before, home);
};

export { fetchByPlace };
