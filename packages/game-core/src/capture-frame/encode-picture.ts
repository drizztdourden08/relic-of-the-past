/* @layer bridge-wasm @kind logic */
const encodePicture = (canvas: HTMLCanvasElement): Promise<Blob | null> => new Promise((resolve) => {
  try {
    canvas.toBlob(resolve, 'image/png');
  } catch {
    resolve(null);
  }
});

export { encodePicture };
