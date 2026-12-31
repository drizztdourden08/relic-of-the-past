/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPictureRecovery, pictureIsLost, wasmRebuildPicture, watchPictureLoss, webglReady } from '@rotp/game-core';
import { log } from '@app/log-bus';
import type { PictureRecoveryParams } from './usePictureRecovery.type';

const usePictureRecovery = (params: PictureRecoveryParams) => {
  const { status, canvasKey, effectsKey, canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, weatherCanvasRef, coverCanvasRef } = params;
  const [pictureKey, setPictureKey] = useState(0);
  const [isPictureLost, setPictureLost] = useState(false);
  const drawnKeyRef = useRef(pictureKey);

  const recovery = useMemo(() => createPictureRecovery({
    rebuild: () => setPictureKey((key) => key + 1),
    onFailed: () => {
      log.error('The picture could not be restored after the graphics context was lost');
      setPictureLost(true);
    },
  }), []);

  useEffect(() => {
    const gameCanvas = canvasRef.current;
    if (status !== 'running' || !gameCanvas) {
      recovery.stop();
      setPictureLost(false);
      return;
    }
    const layers = [fxCanvasRef, shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, weatherCanvasRef, coverCanvasRef];
    const canvases = [gameCanvas, ...layers.map((layer) => layer.current)].filter((canvas) => canvas !== null);
    const stopWatching = watchPictureLoss(canvases, recovery.lost);
    if (drawnKeyRef.current === pictureKey) {
      if (pictureIsLost(gameCanvas)) recovery.lost();
      return stopWatching;
    }
    drawnKeyRef.current = pictureKey;
    const isDrawn = wasmRebuildPicture(gameCanvas, !webglReady());
    log.app(`Graphics context lost: picture rebuilt, ${isDrawn ? 'drawn' : 'not drawn'}`, 'warn');
    if (isDrawn) setPictureLost(false);
    else recovery.lost();
    return stopWatching;
  }, [status, canvasKey, pictureKey, effectsKey, recovery]);

  useEffect(() => recovery.stop, [recovery]);

  return { pictureKey, isPictureLost, reloadPicture: recovery.reload };
};

export { usePictureRecovery };
