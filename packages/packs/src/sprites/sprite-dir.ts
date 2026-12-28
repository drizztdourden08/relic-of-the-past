/* @layer shared-storage @kind logic */
import { SPRITES_DIR } from './sprites.constants';

const spriteDir = (romFile: string): string => `${SPRITES_DIR}/${romFile.replace(/\.(sfc|smc)$/i, '')}`;

export { spriteDir };
