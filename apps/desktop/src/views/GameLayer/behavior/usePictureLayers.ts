/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { setPictureLayers } from '@rotp/game-core';
import type { PictureLayerRefs } from './usePictureLayers.type';

const usePictureLayers = (refs: PictureLayerRefs): void => {
  const { groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, shadowCanvasRef, snowfallCanvasRef, weatherCanvasRef } = refs;
  const layers = [groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, shadowCanvasRef, snowfallCanvasRef, weatherCanvasRef];
  useEffect(() => setPictureLayers(() => layers
    .map(({ current }) => current)
    .filter((canvas) => canvas !== null)
    .filter(({ hidden, width, height }) => !hidden && width > 0 && height > 0)), layers);
};

export { usePictureLayers };
