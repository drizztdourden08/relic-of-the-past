/* @layer bridge-wasm @kind logic */
const pictureIsLost = (gameCanvas: HTMLCanvasElement): boolean =>
  gameCanvas.getContext('webgl')?.isContextLost() ?? false;

export { pictureIsLost };
