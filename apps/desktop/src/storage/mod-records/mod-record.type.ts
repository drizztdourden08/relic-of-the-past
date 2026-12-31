/* @layer renderer-lib @kind types */
import type { ModValue } from '@rotp/mods';

interface ModRecord {
  version: string | null;
  settings: Record<string, ModValue>;
  data: Record<string, unknown>;
}

export type { ModRecord };
