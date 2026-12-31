/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { setPictureLayers } from '@rotp/game-core';
import type { PictureLayerRefs } from './usePictureLayers.type';

const usePictureLayers = ({ groundCanvasRef, seasonCanvasRef, waterCanvasRef, shadowCanvasRef, weatherCanvasRef }: PictureLayerRefs): void => {
  useEffect(() => setPictureLayers(() => [groundCanvasRef, seasonCanvasRef, waterCanvasRef, shadowCanvasRef, weatherCanvasRef]
    .map(({ current }) => current)
    .filter((canvas) => canvas !== null)
    .filter(({ hidden, width, height }) => !hidden && width > 0 && height > 0)), [groundCanvasRef, seasonCanvasRef, shadowCanvasRef, waterCanvasRef, weatherCanvasRef]);
};

export { usePictureLayers };
