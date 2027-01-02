/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { USUAL_LOOK, USUAL_MINIMAP } from './hud-settings-store.constants';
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
  buttonSize: 100,
  showMaxInYellow: false,
  pauseWords: true,
  originalLook: USUAL_LOOK,
  minimap: USUAL_MINIMAP,
  hasOwnMaps: false,
  movesMapWater: true,
  hidesUnseenMap: false,
  mapPins: [],
  isBirdByNumber: false,
  setHudSettings: (patch) => set(patch),
}));

export { useHudSettingsStore };
