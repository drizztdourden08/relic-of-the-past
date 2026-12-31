/* @layer renderer-app @kind types */
import type { ModFileMap } from '@rotp/mods';

interface PickedMod {
  name: string;
  files: ModFileMap;
}

export type { PickedMod };
