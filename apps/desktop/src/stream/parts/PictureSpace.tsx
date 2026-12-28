/* @layer renderer-app @kind component */
import { useEffect, useMemo } from 'react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import { GAME_VIEW_RESIZED_EVENT } from '@app/hooks/live-aspect.constants';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '@app/views/GameLayer/GameLayer.constants';
import { useStreamStore } from '../store/useStreamStore';
import type { SizeCanvasProps } from '../stream.type';

const PictureSpace = ({ scale, anchor, fill = false, children }: SizeCanvasProps) => {
  const width = useStreamStore((s) => s.slices.picture?.buffer.width) ?? CANVAS_WIDTH;
  const height = useStreamStore((s) => s.slices.picture?.buffer.height) ?? CANVAS_HEIGHT;
  const style = useMemo(() => {
    if (scale > 0) return { width: (width / BUFFER_OVERSAMPLE) * scale, height: (height / BUFFER_OVERSAMPLE) * scale };
    return { aspectRatio: `${width} / ${height}`, maxWidth: '100%', maxHeight: fill ? 'none' : '100%' };
  }, [scale, fill, width, height]);
  const names = ['stream-picture-space', anchor && `stream-picture-space--${anchor}`, fill && scale === 0 && 'stream-picture-space--fill'];

  useEffect(() => {
    window.dispatchEvent(new Event(GAME_VIEW_RESIZED_EVENT));
  }, [width, height]);

  return (
    <Box className={names.filter(Boolean).join(' ')} style={style}>
      <Canvas id="canvas" className="stream-size-canvas" width={width} height={height} />
      {children}
    </Box>
  );
};

export { PictureSpace };
