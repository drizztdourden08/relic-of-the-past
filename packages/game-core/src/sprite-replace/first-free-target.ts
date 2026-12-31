/* @layer bridge-wasm @kind logic */
import type { SpriteTable } from './sprite-replace.type';

const firstFreeTarget = ({ casts, cells, streamed, palettes }: SpriteTable): number =>
  [...casts, ...cells, ...streamed, ...palettes].reduce((most, { target }) => Math.max(most, target + 1), 0);

export { firstFreeTarget };
