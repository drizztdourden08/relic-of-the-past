/* @layer renderer-hud @kind component */
import { useLayoutEffect, useRef } from 'react';
import type { HudLiveCanvasProps } from './HudLiveCanvas.type';

const HudLiveCanvas = ({ width, height, still = false, paint }: HudLiveCanvasProps) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [w, h] = [width, height].map((side) => Math.max(1, Math.round(side * window.devicePixelRatio)));

  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return undefined;
    const frame = { id: 0 };
    const tick = (now: number): void => {
      paint(ctx, now);
      if (!still) frame.id = requestAnimationFrame(tick);
    };
    tick(performance.now());
    return () => cancelAnimationFrame(frame.id);
  }, [h, paint, still, w]);

  return <canvas ref={canvas} width={w} height={h} style={{ display: 'block', width: '100%', height: '100%' }} />;
};

export { HudLiveCanvas };
