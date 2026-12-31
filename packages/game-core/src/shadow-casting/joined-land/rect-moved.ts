/* @layer bridge-wasm @kind logic */
import type { Rect } from './joined-land.type';

const rectMoved = ({ left, top, right, bottom }: Rect, across: number, down: number): Rect => ({ left: left + across, top: top + down, right: right + across, bottom: bottom + down });

export { rectMoved };
