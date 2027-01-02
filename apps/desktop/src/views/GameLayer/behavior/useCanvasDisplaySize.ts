/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import type React from 'react';
import { canvasSizes } from './canvas-sizes';
import type { DisplaySize } from '../GameLayer.type';

const useCanvasDisplaySize = (
  canvasRefs: readonly React.RefObject<HTMLCanvasElement | null>[],
  fitSize: DisplaySize,
  status: string,
  canvasKey: string | number,
): void => {
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const { target, contentRect } of entries) {
        if (target instanceof HTMLCanvasElement && contentRect.width && contentRect.height) {
          canvasSizes.set(target, { width: contentRect.width, height: contentRect.height });
        }
      }
    });
    const applyStyles = () => {
      for (const ref of canvasRefs) {
        const canvas = ref.current;
        if (!canvas) continue;
        if (!canvasSizes.has(canvas)) canvasSizes.set(canvas, fitSize);
        observer.observe(canvas);
        canvas.style.width = `${fitSize.width}px`;
        canvas.style.height = `${fitSize.height}px`;
      }
    };
    applyStyles();
    const id = status === 'running' ? requestAnimationFrame(applyStyles) : null;
    return () => {
      if (id !== null) cancelAnimationFrame(id);
      observer.disconnect();
    };
  }, [fitSize, status, canvasKey]);
};

export { useCanvasDisplaySize };
