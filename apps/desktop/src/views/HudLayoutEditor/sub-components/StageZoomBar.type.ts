/* @layer renderer-components @kind types */
import type { StageZoom } from '@app/hud-layout-editing/stage-view';

interface StageZoomBarProps {
  zoom: StageZoom;
  showGrid: boolean;
  onToggleGrid: () => void;
}

export type { StageZoomBarProps };
