/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import { createHolePicture } from './create-hole-picture';
import { hideCanvas } from './hide-canvas';
import { paintHoles } from './paint-holes';
import { picturePull } from './picture-pull';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { FluidHolesParams, HolePicture, ShownHoleScene } from './useFluidHoles.type';
import type { HdGround, PictureNow, PlainNow } from './useHdGround.type';

const useFluidHoles = (params: FluidHolesParams): HdGround => {
  const { status, isWanted, canvasKey, canvasRef, holesCanvasRef, pictureNow, plainNow } = params;
  const holesRef = useRef<HolePicture | null>(null);
  const shownRef = useRef<ShownHoleScene>({ time: -1, frame: -1, canvas: null, scene: null });

  const holesNow = useCallback<PictureNow>((time) => {
    const holes = holesRef.current, canvas = holesCanvasRef.current, picture = pictureNow(time);
    if (!holes || !canvas || !picture) return picture;
    const { frame } = picturePull;
    if (shownRef.current.time !== time || shownRef.current.frame !== frame) {
      const scene = paintHoles({ ...holes, picture, time });
      hideCanvas(canvas, scene === null);
      shownRef.current = { time, frame, canvas: scene ? canvas : picture, scene };
    }
    return shownRef.current.canvas;
  }, [pictureNow, holesCanvasRef]);

  const plainHolesNow = useCallback<PlainNow>((plain) => {
    const holes = holesRef.current, canvas = holesCanvasRef.current, ground = plainNow(plain), { scene } = shownRef.current;
    return holes && canvas && scene && holes.renderer.render(ground ?? plain, scene) ? canvas : ground;
  }, [plainNow, holesCanvasRef]);

  useCanvasOverlayLoop<HolePicture>({
    status,
    effect: 'holes',
    isWanted,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: holesCanvasRef,
    rendererRef: holesRef,
    createRenderer: createHolePicture,
    onFrame: ({ time }) => { holesNow(time); },
  });

  return { pictureNow: holesNow, plainNow: plainHolesNow };
};

export { useFluidHoles };
