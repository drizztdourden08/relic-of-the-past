/* @layer renderer-hud @kind logic */
import { useHudSettingsStore } from '../stores/hud-settings-store';

const streamerModeOn = (): boolean => useHudSettingsStore.getState().streamer;

export { streamerModeOn };
