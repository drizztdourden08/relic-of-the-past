/* @layer renderer-app @kind logic */
import { LOCK_CAUSE_ORDER } from '@drizztdourden08/brock-react';
import type { LockCauseProvider } from '@drizztdourden08/brock-react';
import { gbaEntryOfKey } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { useSecondCartridgeStore } from '@app/stores/second-cartridge-store';

const lacksCartridge = (key: string): boolean => {
  const needs = gbaEntryOfKey(key)?.needs ?? 'nothing';
  return needs !== 'nothing' && !useSecondCartridgeStore.getState().isImported;
};

const secondCartridgeLockProvider: LockCauseProvider<GameSettings> = {
  id: 'secondCartridge',
  order: LOCK_CAUSE_ORDER.developer,
  causeOf: (key) => (lacksCartridge(key) ? 'secondCartridge' : null),
};

export { secondCartridgeLockProvider };
