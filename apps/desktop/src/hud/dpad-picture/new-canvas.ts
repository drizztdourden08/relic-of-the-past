/* @layer renderer-lib @kind logic */
const newCanvas = (w: number, h: number = w): CanvasRenderingContext2D | null => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext('2d', { willReadFrequently: true });
};

export { newCanvas };
