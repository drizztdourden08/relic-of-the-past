/* @layer bridge-wasm @kind logic */
import type { GameUIState } from '@rotp/game-data';
import { ownedItemIds } from '@app/hud/menu-data';
import { log } from '../../log-bus';
import { saveAcquired } from '../../storage/profile-data-store';
import { liveSettingsNow } from '../live-settings';
import { acquiredState } from './acquired-state';
import { isMushroomHeld } from './is-mushroom-held';
import { nextAcquired } from './next-acquired';
import { openRecord } from './open-record';
import { recordsItems } from './records-items';

const noteItems = ({ mode, inventory, saveMenu: { fileNumber } }: GameUIState): void => {
  const { profileId, record, settle } = acquiredState;
  if (!profileId || mode !== 'gameplay' || !recordsItems(liveSettingsNow())) return;
  if (!record) {
    void openRecord(profileId);
    return;
  }
  const mushroomHeld = isMushroomHeld();
  Object.assign(acquiredState, { settle: false, mushroom: mushroomHeld });
  const known = record[fileNumber] ?? [];
  const owned = ownedItemIds({ inventory, mushroomHeld });
  const next = nextAcquired(known, { owned, settle });
  if (next === known) return;
  acquiredState.record = { ...record, [fileNumber]: next };
  saveAcquired(profileId, acquiredState.record).catch(() => { log.error('[Items] The order of the items was not saved'); });
};

export { noteItems };
