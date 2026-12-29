/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { useCanvasFit } from '@app/hooks/useCanvasFit';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import type { FitSize } from '@app/hooks/use-canvas-fit.type';
import type { PictureFitParams } from '../GameRoute.type';

const usePictureFit = ({ containerRef, bufSize, picture, isBeside, scale }: PictureFitParams): FitSize => {
  const fitted = useCanvasFit({
    containerRef, bufW: bufSize.w, bufH: bufSize.h, stretch: picture?.stretch && !isBeside, pixelPerfect: picture?.pixelPerfect,
  });
  const fixed = useMemo(
    () => ({ width: (bufSize.w / BUFFER_OVERSAMPLE) * scale, height: (bufSize.h / BUFFER_OVERSAMPLE) * scale }),
    [bufSize.w, bufSize.h, scale],
  );
  return scale > 0 ? fixed : fitted;
};

export { usePictureFit };
