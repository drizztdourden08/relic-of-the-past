/* @layer shared-game @kind logic */
import { BLANK_TILE } from './japanese-layout.constants';
import type { Label } from './japanese-layout.type';

const joined = (...parts: readonly Label[]): Label => parts.filter(({ top }) => top.length > 0).reduce<Label>((line, part) => ({
  top: line.top.length > 0 ? [...line.top, BLANK_TILE, ...part.top] : part.top,
  bottom: line.bottom.length > 0 ? [...line.bottom, BLANK_TILE, ...part.bottom] : part.bottom,
}), { top: [], bottom: [] });

export { joined };
