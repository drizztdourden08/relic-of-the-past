/* @layer renderer-hud @kind component */
import { useLayoutEffect, useRef } from 'react';
import type { HudCanvasProps } from './HudCanvas.type';

const HudCanvas = (props: HudCanvasProps) => {
  const { picture, dots } = props;
  const canvas = useRef<HTMLCanvasElement>(null);
  const side = dots / window.devicePixelRatio;

  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, dots, dots);
    if (picture) ctx.drawImage(picture, 0, 0);
  }, [dots, picture]);

  return <canvas ref={canvas} width={dots} height={dots} style={{ display: 'block', width: side, height: side }} />;
};

export { HudCanvas };
