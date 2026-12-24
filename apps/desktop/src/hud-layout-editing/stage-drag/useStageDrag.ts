/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useRef } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ghostFor } from '../drop-ghost';
import { useDragGesture } from '../useDragGesture';
import { stageDropAt } from './stage-drop-at';
import { stagePoint } from './stage-point';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { StageDrag, StageDragInput, StageDrop, StagePoint } from './stage-drag.type';

const isSameDrop = (a: StageDrop, b: StageDrop): boolean => JSON.stringify(a) === JSON.stringify(b);

const useStageDrag = (input: StageDragInput): StageDrag => {
  const t = useT();
  const { doc } = input;
  const origin = useRef<StagePoint | null>(null);
  const api = useRef(input);
  api.current = input;

  const resolve = useCallback((event: PointerEvent, sourceId: string): StageDrop | null => {
    const { stageRef, scale, placed, ctx } = api.current;
    const point = stagePoint(event, stageRef.current, scale);
    const from = origin.current;
    if (!point || !from) return null;
    const delta = { x: point.x - from.x, y: point.y - from.y };
    return stageDropAt({ doc: api.current.doc, placed, ctx, sourceId, point, delta, loose: event.altKey });
  }, []);

  const commit = useCallback((drop: StageDrop, sourceId: string): void => {
    const { edits } = api.current;
    if (drop.kind === 'offset') edits.patch(sourceId, { margin: drop.margin });
    else if (drop.intent.kind !== 'refused') edits.drop([sourceId], drop.intent);
  }, []);

  const drag = useDragGesture<StageDrop>({ resolve, commit, same: isSameDrop });
  const { sourceId, payload } = drag;
  const begin = drag.start;

  const start = useCallback((event: ReactPointerEvent, id: string): void => {
    origin.current = stagePoint(event, api.current.stageRef.current, api.current.scale);
    begin(event, id);
  }, [begin]);

  const ghost = useMemo(
    () => (sourceId && payload?.kind === 'slot' ? ghostFor(doc, [sourceId], payload.intent, t) : null),
    [doc, payload, sourceId, t],
  );

  return { sourceId, drop: payload, ghost, start };
};

export { useStageDrag };
