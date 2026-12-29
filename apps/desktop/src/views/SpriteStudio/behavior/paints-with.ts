/* @layer renderer-components @kind logic */
import type { Span } from './color-span.type';
import { CLEAR_COLOR } from './paints-with.constants';

const paintsWith = (color: number, { first, count }: Span): boolean =>
  color === CLEAR_COLOR || (color >= first && color < first + count);

export { paintsWith };
