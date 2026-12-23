/* @layer renderer-appshell @kind hook */
import { useEffect, useRef } from 'react';
import { useBootStore, usePlatform } from '@drizztdourden08/brock-react';
import { effectiveStartup } from '@app/startup-options';
import { useStartupOptionsStore } from '@app/stores/startup-options-store';

const useStartupFullscreen = (): void => {
  const { window: win } = usePlatform();
  const ready = useBootStore((s) => s.phase === 'ready');
  const done = useRef(false);

  useEffect(() => {
    if (!ready || done.current) return;
    done.current = true;
    if (effectiveStartup(useStartupOptionsStore.getState().options).fullscreen) win.setFullscreen(true);
  }, [ready, win]);
};

export { useStartupFullscreen };
