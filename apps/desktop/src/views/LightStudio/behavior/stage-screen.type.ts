/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { PixelRect } from '@app/light-editing';
import type { StagePoint, StudioModel } from './light-studio.type';

interface StageScreen {
  boxRef: RefObject<HTMLDivElement | null>;
  lightRef: RefObject<HTMLCanvasElement | null>;
  marksRef: RefObject<HTMLCanvasElement | null>;
  hoverRef: RefObject<StagePoint | null>;
  draftRef: RefObject<PixelRect | null>;
  modelRef: RefObject<StudioModel>;
}

export type { StageScreen };
