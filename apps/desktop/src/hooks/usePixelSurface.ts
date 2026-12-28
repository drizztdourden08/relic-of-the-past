/* @layer renderer-hooks @kind logic */
import { useEffect, useRef } from 'react';
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';

const usePixelSurface = (image: RgbaImage | null | undefined) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || !image) return;
    canvas.width = image.width;
    canvas.height = image.height;
    context.putImageData(new ImageData(new Uint8ClampedArray(image.rgba), image.width, image.height), 0, 0);
  }, [image]);

  return ref;
};

export { usePixelSurface };
