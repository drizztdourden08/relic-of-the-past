/* @layer bridge-wasm @kind logic */
import type { Rect } from './joined-land.type';

const rectGrown = ({ left, top, right, bottom }: Rect, by: number): Rect => ({ left: left - by, top: top - by, right: right + by, bottom: bottom + by });

export { rectGrown };
