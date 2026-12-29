/* @layer renderer-app @kind logic */
import { setRandomizerStreamerMode } from '@drizztdourden08/brock-randomizer/renderer';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { activeRace } from '@app/game/race/active-race';
import { lineFilter } from '@app/log-bus';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { maskEarlierLines } from './mask-earlier-lines';
import { maskLogLine } from './mask-log-line';
import { maskRaceSeed } from './mask-race-seed';

const apply = (): void => {
  const { streamer } = useHudSettingsStore.getState();
  setRandomizerStreamerMode(streamer || activeRace() !== undefined);
  lineFilter.current = streamer ? maskLogLine : maskRaceSeed;
  if (streamer) maskEarlierLines();
};

const linkStreamerMode = (): (() => void) => {
  apply();
  const stops = [
    useHudSettingsStore.subscribe((state, previous) => {
      if (state.streamer !== previous.streamer) apply();
    }),
    useProfilesStore.subscribe((state, previous) => {
      if (state.active?.race !== previous.active?.race) apply();
    }),
  ];
  return () => stops.forEach((stop) => stop());
};

export { linkStreamerMode };
