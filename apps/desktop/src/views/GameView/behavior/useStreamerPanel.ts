/* @layer renderer-app @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import { withPalette } from '@rotp/hud';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { PANEL_WIDTH_VAR } from '../GameView.constants';
import type { StreamerPanel } from '../GameView.type';

const useStreamerPanel = (isRunning: boolean): StreamerPanel => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const streaming = useStreamerMode();
  const layout = useHudLayoutStore((s) => withPalette(s.layout));
  const panel = isRunning && streaming ? layout.streamer : undefined;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || width <= 0) return undefined;
    root.style.setProperty(PANEL_WIDTH_VAR, `${width}px`);
    return () => { root.style.removeProperty(PANEL_WIDTH_VAR); };
  }, [width]);

  return { rootRef, layout, panel, onWidth: setWidth };
};

export { useStreamerPanel };
