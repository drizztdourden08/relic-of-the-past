/* @layer shared-game @kind logic */
import type { NameIndex } from './name-index.type';

const canLower = (index: NameIndex, keys: readonly string[]): boolean =>
  keys.some((key) => (index.get(key)?.layers.length ?? 0) > 1);

export { canLower };
