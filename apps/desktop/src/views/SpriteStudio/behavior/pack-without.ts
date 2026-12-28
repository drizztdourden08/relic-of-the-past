/* @layer renderer-components @kind logic */
import type { StudioPack } from '../SpriteStudio.type';

const packWithout = (pack: StudioPack, entryId: string): StudioPack => ({
  ...pack,
  edited: true,
  replacements: pack.replacements.filter((replacement) => replacement.target !== entryId),
  roomPatches: pack.roomPatches.filter((patch) => patch !== entryId),
});

export { packWithout };
