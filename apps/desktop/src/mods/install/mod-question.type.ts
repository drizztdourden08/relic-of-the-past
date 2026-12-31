/* @layer renderer-app @kind types */
import type { FoundMod, OpenedRmod } from '@rotp/mods';

interface ModQuestion {
  mod: FoundMod;
  opened: OpenedRmod | null;
  claims: readonly string[];
}

export type { ModQuestion };
