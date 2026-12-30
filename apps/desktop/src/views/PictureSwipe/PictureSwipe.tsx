/* @layer renderer-components @kind component */
import { useMemo, useRef } from 'react';
import { useSettings } from '@drizztdourden08/brock-react';
import { Box, Canvas } from '@drizztdourden08/tessera/primitives';
import { useReducedMotion } from '@app/compounds/HudNodeRenderer';
import { useStyleVars } from '@app/hooks/useStyleVars';
import type { AppSettings } from '@app/settings.type';
import { usePictureSwipe } from './behavior/usePictureSwipe';
import type { PictureSwipeProps } from './PictureSwipe.type';
import { SwipeWordLine } from './sub-components/SwipeWordLine';
import './PictureSwipe.css';

const PictureSwipe = ({ gameCanvasRef, width, height }: PictureSwipeProps) => {
  const originalRef = useRef<HTMLCanvasElement>(null);
  const ribbonRef = useRef<HTMLCanvasElement>(null);
  const { settings: { pathLook } } = useSettings<AppSettings>();
  const isStill = useReducedMotion();
  const boxRef = useStyleVars(useMemo(() => ({ '--swipe-width': `${width}px`, '--swipe-height': `${height}px` }), [width, height]));
  const refs = useMemo(() => ({ game: gameCanvasRef, original: originalRef, ribbon: ribbonRef }), [gameCanvasRef]);
  usePictureSwipe(refs, pathLook, isStill);

  return (
    <Box ref={boxRef} className="game-layer__picture picture-swipe">
      <Canvas ref={originalRef} className="picture-swipe__canvas" hidden />
      <Canvas key={pathLook} ref={ribbonRef} className="picture-swipe__canvas" hidden />
      <SwipeWordLine />
    </Box>
  );
};

export { PictureSwipe };
