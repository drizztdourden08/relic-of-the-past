/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { setPictureLayers } from '@rotp/game-core';
import type { PictureLayerRefs } from './usePictureLayers.type';

const usePictureLayers = ({ waterCanvasRef, shadowCanvasRef, weatherCanvasRef }: PictureLayerRefs): void => {
  useEffect(() => setPictureLayers(() => [waterCanvasRef.current, shadowCanvasRef.current, weatherCanvasRef.current]
    .filter((canvas) => canvas !== null)
    .filter(({ hidden, width, height }) => !hidden && width > 0 && height > 0)), [shadowCanvasRef, waterCanvasRef, weatherCanvasRef]);
};

export { usePictureLayers };
