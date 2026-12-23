/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useGridHandles } from '@app/hud-layout-editing/grid-handles';
import type { GridHandlesInput } from '@app/hud-layout-editing/grid-handles';
import { useT } from '@drizztdourden08/brock-react';

const StageGridHandles = (props: GridHandlesInput) => {
  const t = useT();
  const { scale } = props;
  const { tracks, spanChild, drag, startTrack, startSpan } = useGridHandles(props);
  const span = drag?.kind === 'span' ? drag.target : null;
  const sized = drag?.kind === 'track' ? drag : null;

  return (
    <>
      {tracks.map((handle) => (
        <Box
          key={`${handle.axis}${handle.index}`}
          className="hud-grid-handle"
          data-axis={handle.axis}
          data-held={sized?.handle === handle || undefined}
          title={t('hud-editor:grid-handles.track')}
          style={{ left: handle.line.x * scale, top: handle.line.y * scale, width: handle.line.w * scale, height: handle.line.h * scale }}
          onPointerDown={(event) => startTrack(event, handle)}
        >
          {sized?.handle.axis === handle.axis && sized.handle.index === handle.index && <Text className="hud-grid-handle__size">{sized.size}px</Text>}
        </Box>
      ))}
      {span && (
        <Box
          className="hud-stage__mark"
          data-tone="cell"
          style={{ left: span.mark.x * scale, top: span.mark.y * scale, width: span.mark.w * scale, height: span.mark.h * scale }}
        >
          <Text className="hud-grid-handle__size">{span.place.colSpan} × {span.place.rowSpan}</Text>
        </Box>
      )}
      {spanChild && (
        <Box
          className="hud-span-handle"
          title={t('hud-editor:grid-handles.span')}
          style={{ left: (spanChild.rect.x + spanChild.rect.w) * scale, top: (spanChild.rect.y + spanChild.rect.h) * scale }}
          onPointerDown={startSpan}
        />
      )}
    </>
  );
};

export { StageGridHandles };
