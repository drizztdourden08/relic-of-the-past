/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { liveKeptSave, missingSmallKeys } from '@rotp/navigation';
import { missingKeptItems } from '@rotp/randomizer';
import type { PhysicalPlan } from '@rotp/randomizer';
import { getSessionState } from '../randomizer-client/session-store/get-session-state';
import { pollRoomFlags } from '../tracker';
import type { MissingNow } from './missing-items.type';
import { openedOwnItems } from './opened-own-items';
import { otherItems } from './other-items';

const missingNow = (plan: PhysicalPlan): MissingNow | null => {
  const mod = getModule();
  const { placement, session } = getSessionState();
  if (!mod || placement === null) return null;
  pollRoomFlags(true);
  const save = liveKeptSave(mod);
  if (save === null) return null;
  const isOnline = session?.kind === 'online';
  const opened = openedOwnItems(mod, placement, isOnline ? plan : null);
  const others = otherItems(placement, isOnline);
  return {
    items: missingKeptItems({ opened, others, capacity: placement.stats.capacity }, save.holdings),
    keyDungeons: placement.universalKeys === undefined ? missingSmallKeys(save.dungeons, opened) : [],
  };
};

export { missingNow };
