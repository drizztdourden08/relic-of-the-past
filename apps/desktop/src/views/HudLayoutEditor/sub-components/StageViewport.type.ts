/* @layer renderer-components @kind types */
import type { StageZoom } from '@app/hud-layout-editing/stage-view';
import type { EditorStageProps } from './EditorStage.type';

interface StageViewportProps extends Omit<EditorStageProps, 'frame'> {
  zoom: StageZoom;
}

export type { StageViewportProps };
