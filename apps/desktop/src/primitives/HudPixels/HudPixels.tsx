/* @layer renderer-hud @kind component */
import { useLayoutEffect, useRef } from 'react';
import type { HudPixelsProps } from './HudPixels.type';

const HudPixels = (props: HudPixelsProps) => {
  const { colors, side, size } = props;
  const canvas = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    canvas.current?.getContext('2d')?.putImageData(new ImageData(colors, side, side), 0, 0);
  }, [colors, side]);

  return (
    <canvas ref={canvas} width={side} height={side} style={{ display: 'block', width: size, height: size, imageRendering: 'pixelated' }} />
  );
};

export { HudPixels };
