/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { usePixelSurface } from '@app/hooks/usePixelSurface';
import { usePixelStroke } from './behavior/usePixelStroke';
import { DEFAULT_CELL_SIZE, PIXEL_LINES_FROM_ZOOM } from './PixelCanvas.constants';
import type { PixelCanvasProps } from './PixelCanvas.type';
import './PixelCanvas.css';

const PixelCanvas = (props: PixelCanvasProps) => {
  const { image, label, zoom, under, cellSize = DEFAULT_CELL_SIZE, mark, onStroke } = props;
  const surface = usePixelSurface(image);
  const underSurface = usePixelSurface(under);
  const stroke = usePixelStroke(zoom, onStroke);
  const frame = useMemo((): CSSProperties => ({
    width: image.width * zoom,
    height: image.height * zoom,
    ['--pixel-canvas-zoom' as string]: `${zoom}px`,
    ['--pixel-canvas-cell' as string]: `${cellSize * zoom}px`,
  }), [cellSize, image.height, image.width, zoom]);
  const markFrame = useMemo((): CSSProperties | undefined => mark
    ? { left: mark.x * zoom, top: mark.y * zoom, width: mark.size * zoom, height: mark.size * zoom }
    : undefined, [mark, zoom]);

  return (
    <Box
      className="pixel-canvas"
      style={frame}
      data-editable={onStroke ? '' : undefined}
      data-pixel-lines={zoom >= PIXEL_LINES_FROM_ZOOM ? '' : undefined}
      {...stroke}
    >
      {under && <Canvas ref={underSurface} className="pixel-canvas__layer pixel-canvas__layer--under" aria-hidden />}
      <Canvas ref={surface} className="pixel-canvas__layer" role="img" aria-label={label} />
      <Box className="pixel-canvas__lines" aria-hidden />
      {markFrame && <Box className="pixel-canvas__mark" style={markFrame} aria-hidden />}
    </Box>
  );
};

export { PixelCanvas };
