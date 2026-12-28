/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { liveSettingsNow } from '@app/game/live-settings';
import { useGameFitStore } from '@app/stores/game-fit-store';
import { useShadowEditorStore } from '@app/stores/shadow-editor-store';
import { GAME_CANVAS_ID } from '../stream-feed.constants';

const bufferSize = (): { width: number; height: number } => {
  const canvas = document.getElementById(GAME_CANVAS_ID);
  return canvas instanceof HTMLCanvasElement ? { width: canvas.width, height: canvas.height } : { width: 0, height: 0 };
};

const readStreamPicture = (): StreamSlices['picture'] => {
  const settings = liveSettingsNow();
  const fit = useGameFitStore.getState();
  const shadows = useShadowEditorStore.getState();
  return {
    buffer: bufferSize(),
    display: { width: fit.width, height: fit.height },
    pixelRatio: window.devicePixelRatio,
    stretch: (settings?.viewportConstraint ?? 'none') !== 'none',
    pixelPerfect: settings?.pixelPerfect ?? false,
    filtering: settings?.linearFiltering === true ? 'linear' : 'nearest',
    edgeEffect: settings?.overworldEdgeEffect ?? false,
    shadowCasting: settings?.postProcessingShadows ?? false,
    shadowProject: shadows.loaded ? shadows.project : null,
    align: settings?.pictureAlign ?? 'center',
  };
};

export { readStreamPicture };
