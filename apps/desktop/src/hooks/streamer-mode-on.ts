/* @layer renderer-hud @kind logic */
import { useHudSettingsStore } from '../stores/hud-settings-store';
import { useSpriteAvailabilityStore } from '../stores/sprite-availability-store';
import { layoutHudDrawn } from './layout-hud-drawn';

const streamerModeOn = (): boolean => {
  const hud = useHudSettingsStore.getState();
  return hud.streamer && layoutHudDrawn(hud, useSpriteAvailabilityStore.getState().available);
};

export { streamerModeOn };
