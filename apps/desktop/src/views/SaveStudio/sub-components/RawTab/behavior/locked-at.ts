/* @layer renderer-components @kind logic */
import { fieldsAtOffset } from '@rotp/game-core';

/** True for a byte the studio owns, such as the checksum: it is shown and never edited. */
const lockedAt = (offset: number): boolean => fieldsAtOffset(offset).some(({ locked }) => locked === true);

export { lockedAt };
