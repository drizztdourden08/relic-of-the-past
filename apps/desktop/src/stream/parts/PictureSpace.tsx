/* @layer renderer-app @kind component */
import { useEffect, useMemo } from 'react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import { GAME_VIEW_RESIZED_EVENT } from '@app/hooks/live-aspect.constants';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '@app/views/GameLayer/GameLayer.constants';
import { useStreamStore } from '../store/useStreamStore';
import type { SizeCanvasProps } from '../stream.type';

const PictureSpace = ({ scale, shift, children }: SizeCanvasProps) => {
  const width = useStreamStore((s) => s.slices.picture?.buffer.width) ?? CANVAS_WIDTH;
  const height = useStreamStore((s) => s.slices.picture?.buffer.height) ?? CANVAS_HEIGHT;
  const isShifted = shift !== undefined;
  const style = useMemo(() => {
    const transform = isShifted ? `translateY(${shift}%)` : undefined;
    if (scale > 0) return { width: (width / BUFFER_OVERSAMPLE) * scale, height: (height / BUFFER_OVERSAMPLE) * scale, transform };
    return { aspectRatio: `${width} / ${height}`, maxWidth: '100%', maxHeight: isShifted ? 'none' : '100%', transform };
  }, [scale, isShifted, shift, width, height]);

  useEffect(() => {
    window.dispatchEvent(new Event(GAME_VIEW_RESIZED_EVENT));
  }, [width, height]);

  return (
    <Box className={isShifted ? 'stream-picture-space stream-picture-space--shifted' : 'stream-picture-space'} style={style}>
      <Canvas id="canvas" className="stream-size-canvas" width={width} height={height} />
      {children}
    </Box>
  );
};

export { PictureSpace };
