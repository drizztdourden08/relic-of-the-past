/* @layer renderer-components @kind state */
import type { PicturePull } from './picture-pull.type';

const picturePull: PicturePull = { paint: null, asked: -Infinity, painted: -Infinity, frame: -1 };

export { picturePull };
