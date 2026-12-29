/* @layer shared-game @kind types */
import type { CheckStatus } from '../../check-status.type';

type SharedPlaceKey = string;

interface PlaceCount {
  done: number;
  total: number;
  status: CheckStatus;
}

type PlaceCounts = ReadonlyMap<SharedPlaceKey, PlaceCount>;

export type { PlaceCount, PlaceCounts, SharedPlaceKey };
