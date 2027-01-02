/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import { createSnowPicture } from './create-snow-picture';
import { hideCanvas } from './hide-canvas';
import { paintSnow } from './paint-snow';
import { picturePull } from './picture-pull';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { PictureNow, ShownPicture } from './useHdGround.type';
import type { SeasonSnowParams, SnowPicture } from './useSeasonSnow.type';

const useSeasonSnow = ({ status, isWanted, canvasKey, canvasRef, shadowCanvasRef, snowCanvasRef, snowfallCanvasRef, pictureNow }: SeasonSnowParams): PictureNow => {
  const snowRef = useRef<SnowPicture | null>(null);
  const shownRef = useRef<ShownPicture>({ time: -1, frame: -1, canvas: null });

  const snowedNow = useCallback<PictureNow>((time) => {
    const snow = snowRef.current, canvas = snowCanvasRef.current, fallCanvas = snowfallCanvasRef.current, picture = pictureNow(time);
    if (!snow || !canvas || !fallCanvas || !picture) return picture;
    const { frame } = picturePull;
    if (shownRef.current.time !== time || shownRef.current.frame !== frame) {
      const isDrawn = paintSnow({ ...snow, picture, fallCanvas, time, isLit: shadowCanvasRef.current?.hidden === false });
      hideCanvas(canvas, !isDrawn);
      shownRef.current = { time, frame, canvas: isDrawn ? canvas : picture };
    }
    return shownRef.current.canvas;
  }, [pictureNow, shadowCanvasRef, snowCanvasRef, snowfallCanvasRef]);

  useCanvasOverlayLoop<SnowPicture>({
    status,
    effect: 'snow',
    isWanted,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: snowCanvasRef,
    rendererRef: snowRef,
    createRenderer: (canvas) => createSnowPicture(canvas, snowfallCanvasRef.current),
    onFrame: ({ time }) => { snowedNow(time); },
  });

  return snowedNow;
};

export { useSeasonSnow };
