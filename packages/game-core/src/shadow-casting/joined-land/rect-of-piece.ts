/* @layer bridge-wasm @kind logic */
import type { LandPiece, Rect } from './joined-land.type';

const rectOfPiece = ({ home: [left, top], scene: { width, height } }: LandPiece): Rect => ({ left, top, right: left + width, bottom: top + height });

export { rectOfPiece };
