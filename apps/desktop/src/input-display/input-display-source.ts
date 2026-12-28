/* @layer renderer-lib @kind logic */
import { notifyQuietly } from '@rotp/input-mapping';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { firstDevice } from './first-device';
import { EMPTY_DISPLAY } from './input-display.constants';
import type { InputDisplay, InputDisplaySource } from './input-display.type';
import { pressedDevice } from './pressed-device';
import { readFrame } from './read-frame';
import { readSetup } from './read-setup';

const createInputDisplaySource = (): InputDisplaySource => {
  const listeners = new Set<() => void>();
  let current = EMPTY_DISPLAY;
  let setupText = '';
  let stops: (() => void)[] = [];

  const publish = (next: InputDisplay): void => {
    current = next;
    notifyQuietly(listeners);
  };

  const takeSetup = (): void => {
    const setup = readSetup(getInputManager());
    const text = JSON.stringify(setup);
    if (text === setupText) return;
    setupText = text;
    publish({ ...current, ...setup, active: firstDevice(setup, current) });
  };

  const takeFrame = (): void => {
    const last = { readings: current.readings, keys: current.keys };
    const next = readFrame(getInputManager(), last);
    if (next !== last) publish({ ...current, ...next, active: pressedDevice(last, next) ?? current.active });
  };

  const start = (): void => {
    const manager = getInputManager();
    stops = [
      manager.onInputState(takeFrame), manager.onProfileSet(takeSetup), manager.onDeviceChange(takeSetup),
      useControlSchemeStore.subscribe(takeSetup), useHudLayoutStore.subscribe(takeSetup),
    ];
    takeSetup();
  };

  const stop = (): void => {
    stops.forEach((end) => end());
    stops = [];
    current = { ...current, readings: {}, keys: [] };
  };

  return {
    getState: () => current,
    subscribe: (listener) => {
      const isFirst = listeners.size === 0;
      listeners.add(listener);
      if (isFirst) start();
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) stop();
      };
    },
  };
};

const inputDisplaySource = createInputDisplaySource();

export { inputDisplaySource };
