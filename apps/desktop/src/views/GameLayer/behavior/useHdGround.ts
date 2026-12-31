/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import { createGroundPicture } from './create-ground-picture';
import { paintHdGround } from './paint-hd-ground';
import { pullPicture } from './pull-picture';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { GroundParams, GroundPicture, PictureNow, ShownPicture } from './useHdGround.type';

const useHdGround = ({ status, isWanted, canvasKey, canvasRef, fxCanvasRef, groundCanvasRef }: GroundParams): PictureNow => {
  const groundRef = useRef<GroundPicture | null>(null);
  const shownRef = useRef<ShownPicture>({ time: -1, frame: -1, canvas: null });

  const pictureNow = useCallback<PictureNow>((time) => {
    const frame = pullPicture(time), ground = groundRef.current, canvas = groundCanvasRef.current, picture = fxCanvasRef.current;
    if (!ground || !canvas || !picture) return picture;
    if (shownRef.current.time !== time || shownRef.current.frame !== frame) {
      const isDrawn = paintHdGround({ ...ground, picture, time });
      canvas.hidden = !isDrawn;
      shownRef.current = { time, frame, canvas: isDrawn ? canvas : picture };
    }
    return shownRef.current.canvas;
  }, [fxCanvasRef, groundCanvasRef]);

  useCanvasOverlayLoop<GroundPicture>({
    status,
    effect: 'ground',
    isWanted,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: groundCanvasRef,
    rendererRef: groundRef,
    createRenderer: createGroundPicture,
    onFrame: ({ time }) => { pictureNow(time); },
  });

  return pictureNow;
};

export { useHdGround };
