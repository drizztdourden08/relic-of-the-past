/* @layer renderer-components @kind logic */
import type { StudioEntry, StudioPack } from '../SpriteStudio.type';

const entryInPack = (entry: StudioEntry, pack: StudioPack | undefined): boolean => {
  if (!pack) return false;
  if (entry.kind === 'building') return pack.roomPatches.includes(entry.id);
  return pack.replacements.some((replacement) => replacement.target === entry.id);
};

export { entryInPack };
