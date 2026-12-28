/* @layer renderer-components @kind constants */
import type { PicturePoint } from './studio-art.type';

const STEPS: readonly PicturePoint[] = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];

export { STEPS };
