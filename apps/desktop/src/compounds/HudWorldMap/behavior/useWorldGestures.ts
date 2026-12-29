/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { createWorldGestures } from './create-world-gestures';
import type { WorldControls } from './world-gestures.type';
import type { HudWorldView, WorldSpotPress } from '../HudWorldMap.type';

const controlsOf = (canvas: HTMLCanvasElement, { moves, sight }: HudWorldView): WorldControls => {
  const { width, height } = canvas.getBoundingClientRect();
  const now = sight();
  const step = now.tall / Math.max(1, height);
  const spot = (across: number, down: number): WorldSpotPress => ({
    x: now.x + (across - width / 2) * step, y: now.y + (down - height / 2) * step,
  });
  return {
    moveBy: (across, down) => moves?.moveBy(across * step, down * step),
    zoomBy: (factor, across, down) => moves?.zoomBy(factor, spot(across, down)),
    press: (across, down) => moves?.press(spot(across, down)),
  };
};

const useWorldGestures = (surface: RefObject<HTMLCanvasElement | null>, view: HudWorldView): void => {
  const latest = useRef(view);
  useEffect(() => { latest.current = view; });

  useEffect(() => {
    const canvas = surface.current;
    if (!canvas) return undefined;
    const gestures = createWorldGestures(() => controlsOf(canvas, latest.current));
    const own = new AbortController();
    const at = (event: MouseEvent): { x: number; y: number } => {
      event.stopPropagation();
      const { left, top } = canvas.getBoundingClientRect();
      return { x: event.clientX - left, y: event.clientY - top };
    };
    const listen = { signal: own.signal };
    canvas.addEventListener('pointerdown', (event) => {
      canvas.setPointerCapture(event.pointerId);
      gestures.down({ id: event.pointerId, ...at(event) });
    }, listen);
    canvas.addEventListener('pointermove', (event) => gestures.move({ id: event.pointerId, ...at(event) }), listen);
    canvas.addEventListener('pointerup', (event) => { at(event); gestures.up(event.pointerId); }, listen);
    canvas.addEventListener('pointercancel', (event) => { at(event); gestures.up(event.pointerId); }, listen);
    canvas.addEventListener('wheel', (event) => {
      event.preventDefault();
      const { x, y } = at(event);
      gestures.wheel(event.deltaY, x, y);
    }, { ...listen, passive: false });
    return () => own.abort();
  }, [surface]);
};

export { useWorldGestures };
