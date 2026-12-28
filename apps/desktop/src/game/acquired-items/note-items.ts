/* @layer bridge-wasm @kind logic */
import type { GameUIState } from '@rotp/game-data';
import { ownedItemIds } from '@app/hud/menu-data';
import { useControlSchemeStore } from '../../stores/control-scheme-store';
import { log } from '../../log-bus';
import { saveAcquired } from '../../storage/profile-data-store';
import { acquiredState } from './acquired-state';
import { isMushroomHeld } from './is-mushroom-held';
import { nextAcquired } from './next-acquired';
import { openRecord } from './open-record';

const noteItems = ({ mode, inventory, saveMenu: { fileNumber } }: GameUIState): void => {
  const { profileId, record, settle } = acquiredState;
  if (!profileId || mode !== 'gameplay' || useControlSchemeStore.getState().scheme !== 'modern') return;
  if (!record) {
    void openRecord(profileId);
    return;
  }
  acquiredState.settle = false;
  const known = record[fileNumber] ?? [];
  const owned = ownedItemIds({ inventory, mushroomHeld: isMushroomHeld() });
  const next = nextAcquired(known, { owned, settle });
  if (next === known) return;
  acquiredState.record = { ...record, [fileNumber]: next };
  saveAcquired(profileId, acquiredState.record).catch(() => { log.error('[Items] The order of the items was not saved'); });
};

export { noteItems };
