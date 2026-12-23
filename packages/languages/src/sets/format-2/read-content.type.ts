/* @layer shared-storage @kind types */
import type { LegacyVariable, SetNameVariable } from '../../messages';

type StoredRow = LegacyVariable | SetNameVariable;

export type { StoredRow };
