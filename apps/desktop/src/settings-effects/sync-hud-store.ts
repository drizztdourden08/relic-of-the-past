/* @layer renderer-components @kind logic */
import type { GameSettings, MinimapSettings } from '@rotp/features';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { originalHudLook } from './original-hud-look';

const minimapSettings = ({
  minimap, minimapShape, minimapCorner, minimapSize, minimapZoom, minimapStrength, minimapSigns, minimapTurns,
}: GameSettings): MinimapSettings => ({
  minimap, minimapShape, minimapCorner, minimapSize, minimapZoom, minimapStrength, minimapSigns, minimapTurns,
});

const syncHudStore = (s: GameSettings): void => {
  const vanilla = s.vanillaSafe === true;
  useHudSettingsStore.getState().setHudSettings({
    mode: vanilla ? 'original' : s.hudMode,
    style: s.hudStyle,
    ratio: s.hudRatio,
    customW: s.customHudAspectW,
    customH: s.customHudAspectH,
    enhancedParts: vanilla ? [] : s.hudEnhancedParts,
    heartMode: s.hudHeartMode,
    magicMode: s.hudMagicMode,
    countLayout: s.hudCountLayout,
    countdownStyle: s.hudCountdownStyle,
    streamer: s.hudStreamerMode,
    buttonSize: s.hudButtonSize,
    minimap: minimapSettings(s),
    movesMapWater: s.worldMapWater,
    hidesUnseenMap: s.worldMapClouds,
    mapPins: s.worldMapPins,
    isBirdByNumber: s.birdMapByNumber,
    hasOwnMaps: !vanilla && s.mapMemory && s.hudMaps === 'hud',
    showMaxInYellow: s.showMaxItemsInYellow,
    pauseWords: !vanilla && s.langPauseWords,
    originalLook: originalHudLook(s),
  });
};

export { syncHudStore };
