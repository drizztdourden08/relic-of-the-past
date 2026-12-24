/* @layer renderer-components @kind types */
import type { DropIntent } from '../drop-intent';
import type { GhostModel } from '../drop-ghost';
import type { NodeEdits } from '../node-edits.type';
import type { Edges, HudLayout, MeasureContext, PlacedNode, Rect } from '@rotp/hud';
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';

interface StagePoint { x: number; y: number }

type StageDrop =
  | { kind: 'slot'; tone: 'line' | 'cell' | 'refused'; intent: DropIntent; mark: Rect }
  | { kind: 'offset'; tone: 'offset'; margin: Edges | undefined; mark: Rect; offset: StagePoint };

interface StageScene {
  doc: HudLayout;
  placed: readonly PlacedNode[];
  ctx: MeasureContext;
}

interface StageDropInput extends StageScene {
  sourceId: string;
  point: StagePoint;
  delta: StagePoint;
  loose: boolean;
}

interface OffsetDropInput {
  source: PlacedNode;
  host: PlacedNode;
  placed: readonly PlacedNode[];
  delta: StagePoint;
  loose: boolean;
}

interface FlexSlotAt { index: number; line: Rect }

interface SlotSpan { at: number; start: number; end: number }

interface DropTarget { intent: DropIntent; mark: Rect; tone: 'line' | 'cell'; isHome: boolean }

interface StageDragInput extends StageScene {
  scale: number;
  stageRef: RefObject<HTMLElement | null>;
  edits: NodeEdits;
}

interface StageDrag {
  sourceId: string | null;
  drop: StageDrop | null;
  ghost: GhostModel | null;
  start: (event: ReactPointerEvent, id: string) => void;
}

interface NudgeKeysInput {
  doc: HudLayout;
  edits: NodeEdits;
  isPinned: (id: string) => boolean;
}

export type {
  DropTarget, FlexSlotAt, SlotSpan, NudgeKeysInput, OffsetDropInput, StageDrag, StageDragInput, StageDrop, StageDropInput, StagePoint,
};
