/* @layer packages @kind logic */
import type { StateStampMods } from '../save-state/save-state.type';

const modMemorySource: { take: () => StateStampMods | null } = { take: () => null };

export { modMemorySource };
