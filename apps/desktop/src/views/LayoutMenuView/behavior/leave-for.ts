/* @layer renderer-hud @kind logic */
import { wasmHostBirdChoose } from '@rotp/game-core';
import type { HudMenuEffect } from '@rotp/hud';
import { leavePauseMenu } from '@app/stores/pause-menu-store';
import { useWorldMapStore } from '@app/stores/world-map-store';

const leaveFor = (stillOpen: boolean, effect: HudMenuEffect | null): boolean => {
  const mustLeave = !stillOpen || effect?.do === 'use' || effect?.do === 'save-quit';
  if (useWorldMapStore.getState().landing !== null) return !mustLeave || wasmHostBirdChoose(null);
  if (effect?.do === 'save-quit') return leavePauseMenu('save-quit');
  return !mustLeave || leavePauseMenu('continue');
};

export { leaveFor };
