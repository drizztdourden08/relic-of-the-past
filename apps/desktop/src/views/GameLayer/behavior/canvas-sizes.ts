/* @layer renderer-components @kind logic */
import type { DisplaySize } from '../GameLayer.type';

const canvasSizes = new WeakMap<HTMLCanvasElement, DisplaySize>();

export { canvasSizes };
