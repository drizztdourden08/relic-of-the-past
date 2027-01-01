/* @layer renderer-components @kind component */
import { useRef } from 'react';
import { Canvas } from '@drizztdourden08/tessera/primitives';
import { useReducedMotion } from '@app/compounds/HudNodeRenderer';
import { usePathPreview } from '../behavior/usePathPreview';
import type { PathPreviewProps } from '../PathLookControl.type';

const PathPreview = ({ look, settings }: PathPreviewProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isStill = useReducedMotion();
  usePathPreview(canvasRef, look, settings, settings.pathMoves && !isStill);
  return <Canvas ref={canvasRef} className="path-look-control__preview" aria-hidden />;
};

export { PathPreview };
