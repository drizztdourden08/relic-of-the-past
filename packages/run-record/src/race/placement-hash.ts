/* @layer shared-run @kind logic */
import { canonicalJson } from '../code/canonical-json';
import { sha256Hex } from '../code/sha256-hex';

const placementHash = (placement: object): string => {
  const { stats: _stats, ...drawn } = placement as Record<string, unknown>;
  return sha256Hex(canonicalJson(drawn));
};

export { placementHash };
