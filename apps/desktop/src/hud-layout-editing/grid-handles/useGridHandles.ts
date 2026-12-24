/* @layer renderer-components @kind hook */
import { useMemo, useRef, useState } from 'react';
import { stagePoint } from '../stage-drag';
import { setTrack } from '../track-extents';
import { useWindowDrag } from '../useWindowDrag';
import { gridHostOf } from './grid-host-of';
import { spanAt } from './span-at';
import { trackHandles } from './track-handles';
import type { HudGridContainer } from '@rotp/hud';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { GridHandles, GridHandlesInput, HandleDrag, TrackHandle } from './grid-handles.type';

const useGridHandles = (input: GridHandlesInput): GridHandles => {
  const { placed, ctx, scale, stageRef, edits } = input;
  const found = useMemo(() => gridHostOf(placed, edits.selectedId), [edits.selectedId, placed]);
  const tracks = useMemo(() => (found ? trackHandles(found.host, ctx) : []), [ctx, found]);
  const [drag, setDrag] = useState<HandleDrag | null>(null);
  const live = useRef<HandleDrag | null>(null);
  const put = (next: HandleDrag | null): void => { live.current = next; setDrag(next); };

  const commit = (): void => {
    const done = live.current;
    put(null);
    if (!done || !found) return;
    if (done.kind === 'span') {
      if (done.target) edits.patch(done.childId, { place: done.target.place });
      return;
    }
    const node = found.host.node as HudGridContainer;
    const next = setTrack(node[done.handle.axis] ?? [], done.handle.index, { px: done.size });
    edits.patch(done.hostId, done.handle.axis === 'columns' ? { columns: next } : { rows: next });
  };

  const begin = useWindowDrag((travel, event) => {
    const now = live.current;
    if (!now || !found) return;
    if (now.kind === 'track') {
      const moved = (now.handle.axis === 'columns' ? travel.x : travel.y) / (scale * Math.max(found.host.scale, Number.EPSILON));
      put({ ...now, size: Math.max(0, Math.round(now.handle.size + moved)) });
      return;
    }
    const point = stagePoint(event, stageRef.current, scale);
    if (point && found.child) put({ ...now, target: spanAt({ host: found.host, child: found.child, ctx, point }) });
  }, commit);

  const start = (event: ReactPointerEvent, first: HandleDrag): void => {
    if (event.button !== 0) return;
    event.stopPropagation();
    event.preventDefault();
    put(first);
    begin(event);
  };

  const startTrack = (event: ReactPointerEvent, handle: TrackHandle): void => {
    if (found) start(event, { kind: 'track', hostId: found.host.id, handle, size: Math.round(handle.size) });
  };

  const startSpan = (event: ReactPointerEvent): void => {
    if (found?.child) start(event, { kind: 'span', childId: found.child.id, target: null });
  };

  return { tracks, spanChild: found?.child ?? null, drag, startTrack, startSpan };
};

export { useGridHandles };
