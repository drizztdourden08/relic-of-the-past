/* @layer renderer-app @kind hook */
import { useLayoutEffect } from 'react';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';

const useHudOnPicture = (): void => {
  const isBeside = useHudSettingsStore((s) => s.streamer);

  useLayoutEffect(() => {
    if (isBeside) useHudSettingsStore.setState({ streamer: false });
  }, [isBeside]);
};

export { useHudOnPicture };
