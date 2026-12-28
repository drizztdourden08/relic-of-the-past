/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { hostApi, useVolumeStore } from '@drizztdourden08/brock-react';
import { subscribeGameState } from '@app/game';

const useStartupVolume = (): void => {
  useEffect(() => {
    const startup = hostApi()?.startup;
    if (startup?.muted === true || !startup?.sound) return;
    const unsubscribe = subscribeGameState((state) => {
      if (state.status !== 'running') return;
      unsubscribe();
      const { value, muted, toggleMute } = useVolumeStore.getState();
      if (muted || value <= 0) toggleMute();
    });
    return unsubscribe;
  }, []);
};

export { useStartupVolume };
