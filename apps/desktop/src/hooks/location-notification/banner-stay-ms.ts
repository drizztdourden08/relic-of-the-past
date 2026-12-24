/* @layer renderer-hud @kind logic */
import { useHudLayoutStore } from '../../stores/hud-layout-store';
import { useHudSettingsStore } from '../../stores/hud-settings-store';
import { useSpriteAvailabilityStore } from '../../stores/sprite-availability-store';
import { layoutHudDrawn } from '../layout-hud-drawn';

const bannerStayMs = (plain: number): number => {
  const { notices } = useHudLayoutStore.getState().layout;
  const drawn = layoutHudDrawn(useHudSettingsStore.getState(), useSpriteAvailabilityStore.getState().available);
  return drawn && notices ? notices.banner.timing.stay : plain;
};

export { bannerStayMs };
