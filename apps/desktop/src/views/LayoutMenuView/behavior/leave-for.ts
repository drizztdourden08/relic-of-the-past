/* @layer renderer-hud @kind logic */
import type { HudMenuEffect } from '@rotp/hud';
import { leavePauseMenu } from '@app/stores/pause-menu-store';

const leaveFor = (stillOpen: boolean, effect: HudMenuEffect | null): boolean => {
  if (effect?.do === 'save-quit') return leavePauseMenu('save-quit');
  return stillOpen && effect?.do !== 'use' ? true : leavePauseMenu('continue');
};

export { leaveFor };
