/* @layer renderer-components @kind logic */
import { fieldsAtOffset } from '@rotp/game-core';

const lockedAt = (offset: number): boolean => fieldsAtOffset(offset).some(({ locked }) => locked === true);

export { lockedAt };
