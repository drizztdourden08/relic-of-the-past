/* @layer renderer-components @kind component */
import { useEffect, useMemo, useRef } from 'react';
import { Canvas } from '@drizztdourden08/tessera/primitives';
import { ValueBox } from '@app/primitives/ValueBox';
import type { HiderPictureProps } from './HiderPicture.type';
import './HiderPicture.css';

const HiderPicture = ({ piece, label }: HiderPictureProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const width = piece?.width ?? 1;
  const height = piece?.height ?? 1;
  const values = useMemo(() => ({ '--piece-across': width, '--piece-down': height }), [width, height]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (piece === null || canvas === null) return;
    canvas.width = piece.width;
    canvas.height = piece.height;
    canvas.getContext('2d')?.putImageData(new ImageData(piece.pixels, piece.width, piece.height), 0, 0);
  }, [piece]);

  return (
    <ValueBox className="hider-picture" values={values} data-empty={piece === null || undefined}>
      <Canvas ref={canvasRef} className="hider-picture__canvas" role="img" aria-label={label} />
    </ValueBox>
  );
};

export { HiderPicture };
