/* @layer renderer-hud @kind logic */
import type { HudMenuEffect } from '@rotp/hud';
import { liveSettingsNow } from '@app/game/live-settings';
import { useControlSchemeStore, usesDefaultButtons } from '@app/stores/control-scheme-store';

const holdButtons = (effect: HudMenuEffect): void => {
  const settings = liveSettingsNow();
  if (effect.do !== 'pick' || !settings || !usesDefaultButtons(settings)) return;
  const { assignments, setAssignments } = useControlSchemeStore.getState();
  setAssignments(assignments);
};

export { holdButtons };
