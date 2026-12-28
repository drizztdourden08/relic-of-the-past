/* @layer renderer-components @kind logic */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';

const decodePng = async (bytes: Uint8Array): Promise<RgbaImage | null> => {
  const bitmap = await createImageBitmap(new Blob([bytes.slice()], { type: 'image/png' })).catch(() => null);
  if (!bitmap) return null;
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const context = canvas.getContext('2d');
  if (!context) return null;
  context.drawImage(bitmap, 0, 0);
  const { data, width, height } = context.getImageData(0, 0, bitmap.width, bitmap.height);
  return { width, height, rgba: data };
};

export { decodePng };
