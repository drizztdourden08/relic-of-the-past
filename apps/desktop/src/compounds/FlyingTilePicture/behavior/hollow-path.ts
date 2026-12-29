/* @layer renderer-components @kind logic */
import { drawingOf } from '@rotp/features';

const hollowPath = (rows: readonly string[]): string => drawingOf(rows).tiles.map(({ x, y }) => `M${x} ${y}h1v1h-1z`).join('');

export { hollowPath };
