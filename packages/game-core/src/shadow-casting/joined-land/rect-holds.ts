/* @layer bridge-wasm @kind logic */
import type { Rect } from './joined-land.type';

const rectHolds = (outer: Rect, inner: Rect): boolean => outer.left <= inner.left && outer.top <= inner.top && outer.right >= inner.right && outer.bottom >= inner.bottom;

export { rectHolds };
