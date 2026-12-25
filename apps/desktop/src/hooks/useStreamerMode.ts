/* @layer renderer-hud @kind hook */
import { useHudSettingsStore } from '../stores/hud-settings-store';

const useStreamerMode = (): boolean => useHudSettingsStore((s) => s.streamer);

export { useStreamerMode };
