/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { getSpritesBase } from '@rotp/game-data';
import { withPalette } from '@rotp/hud';
import { useHudLayoutStore } from '../stores/hud-layout-store';
import { useHudSettingsStore } from '../stores/hud-settings-store';
import { canvasNativeHeight } from './canvas-native-height';
import { SNES_HEIGHT } from './hooks.constants';
import { useHudWords } from './useHudWords';
import { useLayoutHudDrawn } from './useLayoutHudDrawn';
import type { LayoutNoticeSkin } from './hooks.type';

const useLayoutNotices = (height: number): LayoutNoticeSkin | null => {
  const drawn = useLayoutHudDrawn();
  const design = useHudLayoutStore((s) => withPalette(s.layout).notices);
  const streamer = useHudSettingsStore((s) => s.streamer);
  const spritesBase = getSpritesBase();
  const words = useHudWords();

  return useMemo(() => {
    if (!drawn || !design || height <= 0) return null;
    return { design, streamer, scale: height / canvasNativeHeight(SNES_HEIGHT), spritesBase, words };
  }, [drawn, design, height, spritesBase, streamer, words]);
};

export { useLayoutNotices };
