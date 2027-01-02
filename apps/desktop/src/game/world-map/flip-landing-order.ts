/* @layer renderer-lib @kind logic */
import { useHudSettingsStore } from '@app/stores/hud-settings-store';

const flipLandingOrder = (): void => {
  const birdMapByNumber = !useHudSettingsStore.getState().isBirdByNumber;
  window.dispatchEvent(new CustomEvent('settings:change', { detail: { birdMapByNumber } }));
};

export { flipLandingOrder };
