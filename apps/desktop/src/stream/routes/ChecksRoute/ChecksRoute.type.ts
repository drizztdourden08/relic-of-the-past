/* @layer renderer-app @kind types */
import type { CheckRecord } from '@rotp/game-data';

interface CheckGroup {
  place: string | null;
  checks: CheckRecord[];
}

export type { CheckGroup };
