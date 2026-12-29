/* @layer renderer-app @kind logic */
import { setRandomizerStreamerMode } from '@drizztdourden08/brock-randomizer/renderer';
import { lineFilter } from '@app/log-bus';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { maskEarlierLines } from './mask-earlier-lines';
import { maskLogLine } from './mask-log-line';

const apply = (on: boolean): void => {
  setRandomizerStreamerMode(on);
  lineFilter.current = on ? maskLogLine : null;
  if (on) maskEarlierLines();
};

const linkStreamerMode = (): (() => void) => {
  apply(useHudSettingsStore.getState().streamer);
  return useHudSettingsStore.subscribe((state, previous) => {
    if (state.streamer !== previous.streamer) apply(state.streamer);
  });
};

export { linkStreamerMode };
