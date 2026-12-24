/* @layer renderer-widgets @kind hook */
import { useEffect, useState } from 'react';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import type { InputSetup } from '../ControlsWidget.type';

const readSetup = (): InputSetup => {
  const manager = getInputManager();
  return { profile: manager.getProfile(), devices: manager.getDevices() };
};

const useInputSetup = (): InputSetup => {
  const [setup, setSetup] = useState(readSetup);

  useEffect(() => {
    const manager = getInputManager();
    const refresh = (): void => setSetup(readSetup());
    refresh();
    const stops = [manager.onProfileSet(refresh), manager.onDeviceChange(refresh)];
    return () => stops.forEach((stop) => stop());
  }, []);

  return setup;
};

export { useInputSetup };
