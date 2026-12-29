/* @layer renderer-app @kind hook */
import { useEffect, useState } from 'react';
import { onSchemeBindings } from '@rotp/input-mapping';
import { getInputManager } from '@app/input/input-manager/get-input-manager';

const useInputVersion = (isOn = true): number => {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!isOn) return undefined;
    const manager = getInputManager();
    const bump = (): void => setVersion((v) => v + 1);
    const stops = [manager.onActiveProfileChange(bump), manager.onProfileSet(bump), manager.onDeviceChange(bump), onSchemeBindings(bump)];
    return () => { for (const stop of stops) stop(); };
  }, [isOn]);

  return version;
};

export { useInputVersion };
