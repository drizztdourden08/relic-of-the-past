/* @layer renderer-components @kind types */
import type { FoundObject, ShadowCastingProject, ShadowPart } from '@rotp/game-core';
import type { PixelRect } from '@app/light-editing';
import type { useLightStageStore } from '@app/stores/light-stage-store';
import type { PartHandle, StagePoint, StudioModel } from './light-studio.type';

type StageDrag =
  | { kind: 'pan'; last: StagePoint }
  | { kind: 'sun' }
  | { kind: 'part'; handle: PartHandle['id'] | 'move'; from: StagePoint; start: ShadowCastingProject }
  | { kind: 'placed'; from: StagePoint; start: ShadowCastingProject; ids: string[] }
  | { kind: 'lamp'; id: string; from: StagePoint; start: ShadowCastingProject }
  | { kind: 'draft'; from: StagePoint; rect: PixelRect }
  | { kind: 'paint' };

interface StagePress {
  model: StudioModel;
  stage: ReturnType<typeof useLightStageStore.getState>;
  at: StagePoint;
  px: StagePoint;
  isAdding: boolean;
  change: (next: ShadowCastingProject, step?: string) => void;
  drag: StageDrag | null;
  names: { object: string };
}

interface StageHit {
  found: FoundObject;
  part: ShadowPart;
}

interface StageToolHands {
  down: (press: StagePress) => StageDrag | null;
  move?: (press: StagePress) => StageDrag | null;
  up?: (press: StagePress) => void;
}

export type { StageDrag, StageHit, StagePress, StageToolHands };
