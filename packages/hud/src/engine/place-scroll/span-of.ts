/* @layer shared-hud @kind logic */
import type { Rect } from '../../layouts/geometry.type';
import type { Axis, Span } from './scrolled.type';

const spanOf = ({ x, y, w, h }: Rect, axis: Axis): Span => (
  axis === 'x' ? { from: x, to: x + w } : { from: y, to: y + h }
);

export { spanOf };
