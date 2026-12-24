/* @layer renderer-components @kind logic */
import { readyRomsOf } from './ready-roms-of';
import type { RomGap } from './rom-gap-of.type';

const romGapOf = (roms: RomDisplayInfo[]): RomGap | null => {
  if (roms.length === 0) return 'missing';
  return readyRomsOf(roms).length === 0 ? 'not-ready' : null;
};

export { romGapOf };
