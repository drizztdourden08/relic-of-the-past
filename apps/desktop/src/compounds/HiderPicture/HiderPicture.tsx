/* @layer renderer-components @kind component */
import { useEffect, useRef } from 'react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { drawPiece } from './behavior/draw-piece';
import type { HiderPictureProps } from './HiderPicture.type';
import './HiderPicture.css';

const HiderPicture = ({ feed, label }: HiderPictureProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const draw = (): void => {
      if (canvasRef.current !== null) drawPiece(canvasRef.current, feed.now());
    };
    draw();
    return feed.subscribe(draw);
  }, [feed]);

  return (
    <Box className="hider-picture">
      <Canvas ref={canvasRef} className="hider-picture__canvas" role="img" aria-label={label} />
    </Box>
  );
};

export { HiderPicture };
