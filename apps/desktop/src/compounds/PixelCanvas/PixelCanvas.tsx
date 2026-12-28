/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { usePixelSurface } from '@app/hooks/usePixelSurface';
import { useStyleVars } from '@app/hooks/useStyleVars';
import { usePixelStroke } from './behavior/usePixelStroke';
import { DEFAULT_CELL_SIZE, PIXEL_LINES_FROM_ZOOM } from './PixelCanvas.constants';
import type { PixelCanvasProps } from './PixelCanvas.type';
import './PixelCanvas.css';

const PixelCanvas = (props: PixelCanvasProps) => {
  const { image, label, zoom, under, cellSize = DEFAULT_CELL_SIZE, mark, onStroke } = props;
  const surface = usePixelSurface(image);
  const underSurface = usePixelSurface(under);
  const stroke = usePixelStroke(zoom, onStroke);
  const { x = 0, y = 0, size = 0 } = mark ?? {};
  const frame = useStyleVars(useMemo(() => ({
    '--pixel-canvas-width': `${image.width * zoom}px`,
    '--pixel-canvas-height': `${image.height * zoom}px`,
    '--pixel-canvas-zoom': `${zoom}px`,
    '--pixel-canvas-cell': `${cellSize * zoom}px`,
    '--pixel-canvas-mark-x': `${x * zoom}px`,
    '--pixel-canvas-mark-y': `${y * zoom}px`,
    '--pixel-canvas-mark-size': `${size * zoom}px`,
  }), [cellSize, image.height, image.width, size, x, y, zoom]));

  return (
    <Box
      ref={frame}
      className="pixel-canvas"
      data-editable={onStroke ? '' : undefined}
      data-pixel-lines={zoom >= PIXEL_LINES_FROM_ZOOM ? '' : undefined}
      {...stroke}
    >
      {under && <Canvas ref={underSurface} className="pixel-canvas__layer pixel-canvas__layer--under" aria-hidden />}
      <Canvas ref={surface} className="pixel-canvas__layer" role="img" aria-label={label} />
      <Box className="pixel-canvas__lines" aria-hidden />
      {mark && <Box className="pixel-canvas__mark" aria-hidden />}
    </Box>
  );
};

export { PixelCanvas };
