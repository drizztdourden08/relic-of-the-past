/* @layer renderer-hud @kind logic */
import { useHudSettingsStore } from '../stores/hud-settings-store';
import { useSpriteAvailabilityStore } from '../stores/sprite-availability-store';
import { streamerModeOn } from './streamer-mode-on';

const onStreamerModeChanged = (listener: () => void): (() => void) => {
  let last = streamerModeOn();
  const check = (): void => {
    const next = streamerModeOn();
    if (next === last) return;
    last = next;
    listener();
  };
  const stops = [useHudSettingsStore.subscribe(check), useSpriteAvailabilityStore.subscribe(check)];
  return () => { for (const stop of stops) stop(); };
};

export { onStreamerModeChanged };
