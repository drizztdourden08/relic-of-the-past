/* @layer renderer-components @kind logic */
import { fieldAtOffset } from '@rotp/game-core';
import type { HexTint } from '@drizztdourden08/tessera/composites';
import { GROUP_TINT } from '../RawTab.constants';

/** The tint of a byte: the colour of the group of the field that names it. */
const tintAt = (offset: number): HexTint | null => {
  const field = fieldAtOffset(offset);
  return field === null ? null : GROUP_TINT[field.group];
};

export { tintAt };
