/* @layer renderer-hud @kind hook */
import { useHudSettingsStore } from '../stores/hud-settings-store';
import { useLayoutHudDrawn } from './useLayoutHudDrawn';

const useStreamerMode = (): boolean => {
  const drawn = useLayoutHudDrawn();
  const streamer = useHudSettingsStore((s) => s.streamer);
  return drawn && streamer;
};

export { useStreamerMode };
