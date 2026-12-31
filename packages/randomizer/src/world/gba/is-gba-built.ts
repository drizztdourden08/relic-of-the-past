/* @layer shared-game @kind logic */
import { GBA_ENTRIES } from '@rotp/features';

const isGbaBuilt = (id: string): boolean => GBA_ENTRIES.some((entry) => entry.id === id && entry.isBuilt);

export { isGbaBuilt };
