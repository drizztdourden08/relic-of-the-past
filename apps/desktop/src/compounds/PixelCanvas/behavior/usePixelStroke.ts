/* @layer renderer-hooks @kind logic */
import { useCallback, useRef } from 'react';
import type { PointerEvent } from 'react';
import type { PixelCanvasPhase, PixelCanvasStroke } from '../PixelCanvas.type';

const usePixelStroke = (zoom: number, onStroke: PixelCanvasStroke | undefined) => {
  const drawing = useRef(false);

  const send = useCallback((event: PointerEvent<HTMLElement>, phase: PixelCanvasPhase) => {
    const box = event.currentTarget.getBoundingClientRect();
    onStroke?.({ x: Math.floor((event.clientX - box.left) / zoom), y: Math.floor((event.clientY - box.top) / zoom) }, phase);
  }, [onStroke, zoom]);

  const onPointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
    drawing.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    send(event, 'start');
  }, [send]);

  const onPointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    if (drawing.current) send(event, 'move');
  }, [send]);

  const onPointerUp = useCallback((event: PointerEvent<HTMLElement>) => {
    if (!drawing.current) return;
    drawing.current = false;
    send(event, 'end');
  }, [send]);

  return { onPointerDown, onPointerMove, onPointerUp };
};

export { usePixelStroke };
