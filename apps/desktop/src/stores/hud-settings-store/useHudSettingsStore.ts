/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { USUAL_MINIMAP } from './hud-settings-store.constants';
import type { HudSettingsStore } from './hud-settings-store.type';

const useHudSettingsStore = create<HudSettingsStore>()((set) => ({
  mode: 'original',
  style: 'vanilla',
  ratio: 'match',
  customW: 0,
  customH: 0,
  enhancedParts: ['main', 'pause'],
  heartMode: 'original',
  magicMode: 'original',
  countLayout: 'centered',
  countdownStyle: 'pixel',
  streamer: false,
  showMaxInYellow: false,
  pauseWords: true,
  minimap: USUAL_MINIMAP,
  hasOwnMaps: false,
  movesMapWater: true,
  setHudSettings: (patch) => set(patch),
}));

export { useHudSettingsStore };
