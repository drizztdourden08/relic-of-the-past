/* @layer bridge-wasm @kind logic */
import type { Rect } from './joined-land.type';

const rectShared = (one: Rect, other: Rect): Rect | null => {
  const left = Math.max(one.left, other.left), top = Math.max(one.top, other.top), right = Math.min(one.right, other.right), bottom = Math.min(one.bottom, other.bottom);
  return right > left && bottom > top ? { left, top, right, bottom } : null;
};

export { rectShared };
