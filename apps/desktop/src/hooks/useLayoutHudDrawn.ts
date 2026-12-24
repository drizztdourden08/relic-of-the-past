/* @layer renderer-hud @kind hook */
import { useHudSettingsStore } from '../stores/hud-settings-store';
import { useSpriteAvailabilityStore } from '../stores/sprite-availability-store';
import { layoutHudDrawn } from './layout-hud-drawn';

const useLayoutHudDrawn = (): boolean => {
  const available = useSpriteAvailabilityStore((s) => s.available);
  return useHudSettingsStore((s) => layoutHudDrawn(s, available));
};

export { useLayoutHudDrawn };
