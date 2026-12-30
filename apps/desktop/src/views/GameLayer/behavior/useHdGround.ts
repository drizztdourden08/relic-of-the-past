/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import { createGroundPicture } from './create-ground-picture';
import { paintHdGround } from './paint-hd-ground';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { GroundParams, GroundPicture, HdGround, PictureNow, PlainNow, ShownPicture } from './useHdGround.type';

const useHdGround = ({ status, isWanted, canvasKey, canvasRef, fxCanvasRef, groundCanvasRef }: GroundParams): HdGround => {
  const groundRef = useRef<GroundPicture | null>(null);
  const shownRef = useRef<ShownPicture>({ time: -1, canvas: null, scene: null });

  const pictureNow = useCallback<PictureNow>((time) => {
    const ground = groundRef.current, canvas = groundCanvasRef.current, picture = fxCanvasRef.current;
    if (!ground || !canvas || !picture) return picture;
    if (shownRef.current.time !== time) {
      const scene = paintHdGround({ ...ground, picture, time });
      canvas.hidden = scene === null;
      shownRef.current = { time, canvas: scene ? canvas : picture, scene };
    }
    return shownRef.current.canvas;
  }, [fxCanvasRef, groundCanvasRef]);

  const plainNow = useCallback<PlainNow>((plain) => {
    const ground = groundRef.current, canvas = groundCanvasRef.current, { scene } = shownRef.current;
    return ground && canvas && scene && ground.renderer.render(plain, scene) ? canvas : null;
  }, [groundCanvasRef]);

  useCanvasOverlayLoop<GroundPicture>({
    status,
    isWanted,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: groundCanvasRef,
    rendererRef: groundRef,
    createRenderer: createGroundPicture,
    onFrame: ({ time }) => { pictureNow(time); },
  });

  return { pictureNow, plainNow };
};

export { useHdGround };
