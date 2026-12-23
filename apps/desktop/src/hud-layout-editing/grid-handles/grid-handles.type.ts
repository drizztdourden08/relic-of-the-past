/* @layer renderer-components @kind types */
import type { NodeEdits } from '../node-edits.type';
import type { HudPlace, MeasureContext, PlacedNode, Rect } from '@rotp/hud';
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';

type TrackAxis = 'columns' | 'rows';

interface TrackHandle {
  axis: TrackAxis;
  index: number;
  line: Rect;
  size: number;
}

interface SpanTarget {
  place: HudPlace;
  mark: Rect;
}

interface SpanInput {
  host: PlacedNode;
  child: PlacedNode;
  ctx: MeasureContext;
  point: { x: number; y: number };
}

type HandleDrag =
  | { kind: 'track'; hostId: string; handle: TrackHandle; size: number }
  | { kind: 'span'; childId: string; target: SpanTarget | null };

interface GridHandlesInput {
  placed: readonly PlacedNode[];
  ctx: MeasureContext;
  scale: number;
  stageRef: RefObject<HTMLElement | null>;
  edits: NodeEdits;
}

interface GridHandles {
  tracks: readonly TrackHandle[];
  spanChild: PlacedNode | null;
  drag: HandleDrag | null;
  startTrack: (event: ReactPointerEvent, handle: TrackHandle) => void;
  startSpan: (event: ReactPointerEvent) => void;
}

export type { GridHandles, GridHandlesInput, HandleDrag, SpanInput, SpanTarget, TrackAxis, TrackHandle };
