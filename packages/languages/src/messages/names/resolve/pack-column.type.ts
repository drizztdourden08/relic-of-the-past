/* @layer shared-game @kind types */
import type { PackNameValue } from '../../variables/types';

type PackColumn = { packId: string; names: Record<string, PackNameValue> };

export type { PackColumn };
