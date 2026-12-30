/* @layer renderer-appshell @kind hook */
import { useState, useCallback } from 'react';
import type { GameSettings } from '@rotp/features';
import { usePlatform } from '@drizztdourden08/brock-react';
import { useFullscreenState } from './useFullscreenState';
import { useAspectRatioLock } from './useAspectRatioLock';
import type { DisplayInit } from './useDisplaySettings.type';

const useDisplaySettings = (params: { isGameRunning: boolean }) => {
  const { isGameRunning } = params;
  const { window: win } = usePlatform();

  const [windowMode, setWindowMode] = useState<GameSettings['windowMode']>('windowed');
  const [viewportConstraint, setViewportConstraint] = useState<GameSettings['viewportConstraint']>('none');
  const [aspectRatio, setAspectRatio] = useState<GameSettings['aspectRatio']>('4:3');
  const [showFps, setShowFps] = useState(false);
  const [overworldEdgeEffect, setOverworldEdgeEffect] = useState(true);
  const [pixelPerfect, setPixelPerfect] = useState(false);
  const isFullscreen = useFullscreenState(win);

  const handleConstraintSettingsChange = useCallback((constraint: GameSettings['viewportConstraint'], ar: GameSettings['aspectRatio']) => {
    setViewportConstraint(constraint);
    setAspectRatio(ar);
  }, []);

  useAspectRatioLock({ win, isGameRunning, viewportConstraint, aspectRatio, windowMode, isFullscreen });

  const initFromSettings = useCallback((settings: DisplayInit) => {
    setWindowMode(settings.windowMode);
    setViewportConstraint(settings.viewportConstraint);
    setAspectRatio(settings.aspectRatio);
    setShowFps(settings.displayPerfInTitle);
    setOverworldEdgeEffect(settings.overworldEdgeEffect);
    setPixelPerfect(settings.pixelPerfect);
  }, []);

  return {
    windowMode,
    isFullscreen,
    viewportConstraint,
    aspectRatio,
    showFps,
    overworldEdgeEffect,
    pixelPerfect,
    handleWindowModeChange: setWindowMode,
    handleConstraintSettingsChange,
    handleDisplayPerfChange: setShowFps,
    handleEdgeEffectChange: setOverworldEdgeEffect,
    handlePixelPerfectChange: setPixelPerfect,
    initFromSettings,
  };
};

export { useDisplaySettings };
