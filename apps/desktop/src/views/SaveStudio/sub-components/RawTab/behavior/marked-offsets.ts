/* @layer renderer-components @kind logic */
import type { SaveWarning } from '@rotp/game-core';
import { NO_OFFSETS } from '../RawTab.constants';

/** The bytes a warning points at. */
const markedOffsets = (warnings: readonly SaveWarning[]): ReadonlySet<number> => (
  warnings.length === 0 ? NO_OFFSETS : new Set(warnings.map(({ offset }) => offset))
);

export { markedOffsets };
