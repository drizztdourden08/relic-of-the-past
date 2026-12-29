/* @layer renderer-app @kind logic */
import { PICTURE_CANVAS_ID } from './stream.constants';

const capturePicture = (): Promise<Blob | null> => new Promise((resolve) => {
  const canvas = document.getElementById(PICTURE_CANVAS_ID);
  if (canvas instanceof HTMLCanvasElement) canvas.toBlob(resolve);
  else resolve(null);
});

export { capturePicture };
