/* @layer shared-game @kind types */
import type { NameValue } from '../../variables/types';

type PackColumn = { packId: string; names: Record<string, NameValue> };

export type { PackColumn };
