/* @layer renderer-components @kind types */
import type { StageFrame } from '@app/hud-layout-editing/stage-view';
import type { Size } from '@rotp/hud';

interface StageWidthHandleProps {
  view: Size;
  frame: StageFrame;
  onResize: (width: number) => void;
}

export type { StageWidthHandleProps };
