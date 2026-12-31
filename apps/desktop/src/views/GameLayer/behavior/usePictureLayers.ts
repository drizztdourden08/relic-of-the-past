/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { setPictureLayers } from '@rotp/game-core';
import type { PictureLayerRefs } from './usePictureLayers.type';

const usePictureLayers = ({ groundCanvasRef, waterCanvasRef, shadowCanvasRef, weatherCanvasRef }: PictureLayerRefs): void => {
  useEffect(() => setPictureLayers(() => [groundCanvasRef, waterCanvasRef, shadowCanvasRef, weatherCanvasRef]
    .map(({ current }) => current)
    .filter((canvas) => canvas !== null)
    .filter(({ hidden, width, height }) => !hidden && width > 0 && height > 0)), [groundCanvasRef, shadowCanvasRef, waterCanvasRef, weatherCanvasRef]);
};

export { usePictureLayers };
