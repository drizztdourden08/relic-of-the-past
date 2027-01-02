/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import { createGroundPicture } from './create-ground-picture';
import { hideCanvas } from './hide-canvas';
import { paintHdGround } from './paint-hd-ground';
import { pullPicture } from './pull-picture';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { GroundParams, GroundPicture, HdGround, PictureNow, PlainNow, ShownGround } from './useHdGround.type';

const useHdGround = ({ status, isWanted, canvasKey, canvasRef, fxCanvasRef, groundCanvasRef }: GroundParams): HdGround => {
  const groundRef = useRef<GroundPicture | null>(null);
  const shownRef = useRef<ShownGround>({ time: -1, frame: -1, canvas: null, scene: null });

  const pictureNow = useCallback<PictureNow>((time) => {
    const frame = pullPicture(time), ground = groundRef.current, canvas = groundCanvasRef.current, picture = fxCanvasRef.current;
    if (!ground || !canvas || !picture) return picture;
    if (shownRef.current.time !== time || shownRef.current.frame !== frame) {
      const scene = paintHdGround({ ...ground, picture, time });
      hideCanvas(canvas, scene === null);
      shownRef.current = { time, frame, canvas: scene ? canvas : picture, scene };
    }
    return shownRef.current.canvas;
  }, [fxCanvasRef, groundCanvasRef]);

  const plainNow = useCallback<PlainNow>((plain) => {
    const ground = groundRef.current, canvas = groundCanvasRef.current, { scene } = shownRef.current;
    return ground && canvas && scene && ground.renderer.render(plain, scene) ? canvas : null;
  }, [groundCanvasRef]);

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

  return { pictureNow, plainNow };
};

export { useHdGround };
