/* @layer renderer-lib @kind logic */
import type { WorldMapPin } from '@rotp/features';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { togglePin } from './toggle-pin';
import { PIN_REACH } from './world-page.constants';

const pressPin = (pin: WorldMapPin): void => {
  const worldMapPins = togglePin(useHudSettingsStore.getState().mapPins, pin, PIN_REACH / useMapPageStore.getState().zoom);
  window.dispatchEvent(new CustomEvent('settings:change', { detail: { worldMapPins } }));
};

export { pressPin };
