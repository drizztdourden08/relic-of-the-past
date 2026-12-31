/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { setPictureLayers } from '@rotp/game-core';
import type { PictureLayerRefs } from './usePictureLayers.type';

const usePictureLayers = (refs: PictureLayerRefs): void => {
  useEffect(() => setPictureLayers(() => refs.map(({ current }) => current)
    .filter((canvas) => canvas !== null)
    .filter(({ hidden, width, height }) => !hidden && width > 0 && height > 0)), refs);
};

export { usePictureLayers };
