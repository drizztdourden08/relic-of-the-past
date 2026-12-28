/* @layer renderer-components @kind logic */
import type { StudioEntry, StudioPack } from '../SpriteStudio.type';

const packShowing = (pack: StudioPack, { id, target }: StudioEntry): StudioPack =>
  (target || pack.roomPatches.includes(id) ? pack : { ...pack, roomPatches: [...pack.roomPatches, id] });

export { packShowing };
