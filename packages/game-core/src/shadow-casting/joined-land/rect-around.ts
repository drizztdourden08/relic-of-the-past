/* @layer bridge-wasm @kind logic */
import type { Rect } from './joined-land.type';

const rectAround = (one: Rect, other: Rect): Rect => ({
  left: Math.min(one.left, other.left), top: Math.min(one.top, other.top), right: Math.max(one.right, other.right), bottom: Math.max(one.bottom, other.bottom),
});

export { rectAround };
