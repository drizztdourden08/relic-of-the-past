/* @layer renderer-components @kind logic */
import { buildInBackground } from '@rotp/game-core';

const openArrival = (canvas: HTMLCanvasElement): void => {
  buildInBackground(canvas);
  canvas.hidden = true;
};

export { openArrival };
