/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { StageZoom } from '@app/hud-layout-editing/stage-view';
import type { EditorPreview } from '@app/hud-layout-editing/preview';
import type { EditorStageProps } from './EditorStage.type';

interface StageViewportProps extends Omit<EditorStageProps, 'frame'> {
  zoom: StageZoom;
  onResize: EditorPreview['setWidth'];
  children?: ReactNode;
}

export type { StageViewportProps };
