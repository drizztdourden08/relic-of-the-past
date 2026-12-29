/* @layer renderer-components @kind types */
import type { ShadowPart } from '@rotp/game-core';
import type { PixelRect } from '@app/light-editing';
import type { useLightStageStore } from '@app/stores/light-stage-store';
import type { StageInk, StagePoint, StudioModel } from './light-studio.type';

interface MarkSheet {
  ctx: CanvasRenderingContext2D;
  model: StudioModel;
  stage: ReturnType<typeof useLightStageStore.getState>;
  ink: StageInk;
  hover: StagePoint | null;
  draft: PixelRect | null;
  box: (rect: PixelRect) => [number, number, number, number];
  spot: (point: StagePoint) => StagePoint;
}

type PartSheet = MarkSheet & { part: ShadowPart; rect: PixelRect };

export type { MarkSheet, PartSheet };
