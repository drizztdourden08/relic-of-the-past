/* @layer renderer-components @kind types */
import type { CheckId, CheckRecord } from '@rotp/game-data';
import type { RefObject } from 'react';

interface FiredNoticesInput {
  known: RefObject<Set<CheckId>>;
  reported: RefObject<Set<string>>;
  show: (rows: readonly CheckRecord[], quietMs: number) => void;
}

export type { FiredNoticesInput };
