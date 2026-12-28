/* @layer renderer-components @kind logic */
import type { StudioPack } from '../SpriteStudio.type';

const packSize = (pack: StudioPack): number => pack.replacements.length + pack.roomPatches.length;

export { packSize };
