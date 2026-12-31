/* @layer renderer-app @kind types */
import type { FoundMod } from '@rotp/mods';

interface WantedMods {
  profileId: string | null;
  mods: readonly FoundMod[];
  runsCode: boolean;
}

export type { WantedMods };
