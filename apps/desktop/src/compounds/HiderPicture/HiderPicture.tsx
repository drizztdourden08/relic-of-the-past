/* @layer renderer-components @kind component */
import { useEffect, useMemo, useRef } from 'react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import type { HiderPictureProps } from './HiderPicture.type';
import './HiderPicture.css';

const HiderPicture = ({ piece, label }: HiderPictureProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const width = piece?.width ?? 1;
  const height = piece?.height ?? 1;
  const shape = useMemo(() => ({ '--piece-across': width, '--piece-down': height }), [width, height]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (piece === null || canvas === null) return;
    canvas.width = piece.width;
    canvas.height = piece.height;
    canvas.getContext('2d')?.putImageData(new ImageData(piece.pixels, piece.width, piece.height), 0, 0);
  }, [piece]);

  return (
    <Box className="hider-picture" data-empty={piece === null || undefined}>
      <Canvas ref={canvasRef} className="hider-picture__canvas" style={shape} role="img" aria-label={label} />
    </Box>
  );
};

export { HiderPicture };
