/* @layer shared-game @kind logic */
import { isRecord } from '../is-record';
import type { HintForeignItem } from '../../../world/telepathic-hints';

const foreignThingOf = (raw: unknown): HintForeignItem | undefined => {
  if (!isRecord(raw)) return undefined;
  const { item, player, game } = raw;
  if (typeof item !== 'string' || typeof player !== 'string') return undefined;
  return typeof game === 'string' ? { item, player, game } : { item, player };
};

export { foreignThingOf };
