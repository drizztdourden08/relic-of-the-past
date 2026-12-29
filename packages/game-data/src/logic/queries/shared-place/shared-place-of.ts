/* @layer shared-game @kind logic */
import type { CheckRecord } from '../../../data';
import { MINIGAME_OF_CHECK, UPGRADE_COUNT_BYTES, UPGRADE_POND } from './shared-place.constants';
import type { SharedPlaceKey } from './shared-place.type';

const pondOf = ({ pond, gameId }: CheckRecord): string | undefined =>
  pond?.pondId ?? (UPGRADE_COUNT_BYTES.has(gameId.bufferIndex ?? -1) ? UPGRADE_POND : undefined);

const sharedPlaceOf = (check: CheckRecord): SharedPlaceKey | undefined => {
  const pond = pondOf(check);
  if (pond !== undefined) return `pond:${pond}`;
  const minigame = check.minigame ?? MINIGAME_OF_CHECK.get(check.id);
  return minigame === undefined ? undefined : `minigame:${minigame}`;
};

export { sharedPlaceOf };
