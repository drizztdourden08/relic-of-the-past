/* @layer shared-game @kind logic */
import type { CheckRecord } from '../../../data';
import { UPGRADE_COUNT_BYTES, UPGRADE_POND } from './shared-place.constants';
import type { SharedPlaceKey } from './shared-place.type';

const pondOf = ({ pond, gameId }: CheckRecord): string | undefined =>
  pond?.pondId ?? (UPGRADE_COUNT_BYTES.has(gameId.bufferIndex ?? -1) ? UPGRADE_POND : undefined);

const sharedPlaceOf = (check: CheckRecord): SharedPlaceKey | undefined => {
  const pond = pondOf(check);
  return pond === undefined ? undefined : `pond:${pond}`;
};

export { sharedPlaceOf };
