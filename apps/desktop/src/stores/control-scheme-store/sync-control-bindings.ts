/* @layer renderer-stores @kind logic */
import type { ModernBindings } from '@rotp/game-data';
import { useFedCoreStore } from '../fed-core-store';
import { useControlSchemeStore } from './useControlSchemeStore';
import { reapplyControlSettings } from './reapply-control-settings';

const syncControlBindings = (bindings: ModernBindings | null): void => {
  if (useFedCoreStore.getState().fed) return;
  if (useControlSchemeStore.getState().bindings === bindings) return;
  useControlSchemeStore.getState()._sync({ bindings });
  reapplyControlSettings();
};

export { syncControlBindings };
