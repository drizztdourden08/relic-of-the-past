/* @layer bridge-wasm @kind logic */
import type { TileBox } from './scene-patch.type';

const isMeeting = (one: TileBox, other: TileBox): boolean => one.left < other.right && one.right > other.left && one.top < other.bottom && one.bottom > other.top;

export { isMeeting };
