/* @layer renderer-components @kind types */
import type { NodeEdits } from '@app/hud-layout-editing/node-edits.type';
import type { HudLayout, MeasureContext, PlacedNode } from '@rotp/hud';
import type { RefObject } from 'react';

interface StageDragLayerProps {
  doc: HudLayout;
  placed: readonly PlacedNode[];
  ctx: MeasureContext;
  scale: number;
  stageRef: RefObject<HTMLElement | null>;
  edits: NodeEdits;
}

export type { StageDragLayerProps };
