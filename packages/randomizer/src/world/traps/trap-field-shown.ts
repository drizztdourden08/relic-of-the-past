/* @layer shared-game @kind logic */
import { fieldValueIs } from '../setting-pattern';
import type { FieldValues } from '../setting-pattern';
import type { TrapKind } from './traps.type';

const hasTraps = ({ share }: FieldValues): boolean => share !== undefined && fieldValueIs.range(share) && share[1] > 0;

const hasKind = (kinds: readonly TrapKind[]) => (values: FieldValues): boolean => {
  const { kinds: shares } = values;
  return hasTraps(values) && shares !== undefined && fieldValueIs.shares(shares) && kinds.some((kind) => (shares[kind] ?? 0) > 0);
};

const trapFieldShown = { hasKind, hasTraps } as const;

export { trapFieldShown };
