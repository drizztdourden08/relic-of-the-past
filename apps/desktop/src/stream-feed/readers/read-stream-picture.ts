/* @layer renderer-lib @kind logic */
import { DEFAULT_SETTINGS, wasmGetHandheldWindow } from '@rotp/game-core';
import type { StreamSlices } from '@rotp/stream-views';
import { liveSettingsNow } from '@app/game/live-settings';
import { effectsRest } from '@app/game/picture-swap';
import { useGameFitStore } from '@app/stores/game-fit-store';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import { WINDOW_DOTS } from '@app/views/GameLayer/behavior/handheld-window.constants';
import { GAME_CANVAS_ID } from '../stream-feed.constants';

const bufferSize = (): { width: number; height: number } => {
  if (wasmGetHandheldWindow() !== null) return { width: WINDOW_DOTS.w * BUFFER_OVERSAMPLE, height: WINDOW_DOTS.h * BUFFER_OVERSAMPLE };
  const canvas = document.getElementById(GAME_CANVAS_ID);
  return canvas instanceof HTMLCanvasElement ? { width: canvas.width, height: canvas.height } : { width: 0, height: 0 };
};

const readStreamPicture = (): StreamSlices['picture'] => {
  const settings = liveSettingsNow() ?? DEFAULT_SETTINGS;
  const fit = useGameFitStore.getState();
  return {
    buffer: bufferSize(),
    display: { width: fit.width, height: fit.height },
    pixelRatio: window.devicePixelRatio,
    stretch: settings.viewportConstraint !== 'none',
    pixelPerfect: settings.pixelPerfect,
    filtering: settings.linearFiltering ? 'linear' : 'nearest',
    edgeEffect: settings.overworldEdgeEffect && !effectsRest(),
    align: settings.pictureAlign,
  };
};

export { readStreamPicture };
