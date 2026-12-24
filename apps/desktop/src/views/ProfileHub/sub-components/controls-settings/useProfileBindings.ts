/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import type { ModernBindings } from '@rotp/game-data';
import { resolveModernBindings } from '@rotp/input-mapping';
import type { InputProfile } from '@rotp/input-mapping';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { withTouchDevice } from '@app/input/touch-pad/with-touch-device';

const useProfileBindings = (profile: InputProfile | null): ModernBindings | null => {
  const [, setVersion] = useState(0);
  useEffect(() => getInputManager().onDeviceChange(() => setVersion((version) => version + 1)), []);

  const devices = getInputManager().hidDeviceCache;
  return useMemo(() => resolveModernBindings(profile, withTouchDevice(devices)), [profile, devices]);
};

export { useProfileBindings };
