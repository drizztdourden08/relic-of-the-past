/* @layer renderer-app @kind hook */
import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { withPalette } from '@rotp/hud';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import type { StreamerPanel } from '../GameView.type';

const useStreamerPanel = (isRunning: boolean): StreamerPanel => {
  const [width, setWidth] = useState(0);
  const streaming = useStreamerMode();
  const layout = withPalette(useHudLayoutStore((s) => s.layout));
  const panel = isRunning && streaming ? layout.streamer : undefined;
  const style = useMemo(
    () => (width > 0 ? { '--game-view-panel': `${width}px` } as CSSProperties : undefined),
    [width],
  );

  return { layout, panel, style, onWidth: setWidth };
};

export { useStreamerPanel };
