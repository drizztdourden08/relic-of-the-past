/* @layer shared-types @kind types */
import type { RunView } from '@rotp/run-record';

interface TimerSlice extends Pick<RunView, 'status' | 'slot' | 'realMs' | 'gameMs' | 'rows' | 'bestGapMs'> {
  readAt: number;
  realRuns: boolean;
  gameRuns: boolean;
}

interface StreamCardFact { label: string; value: string }

interface StreamCardContent {
  heading: string;
  badge: string;
  title: string | null;
  clock: { large: string; small: string } | null;
  facts: readonly StreamCardFact[];
  chips: readonly string[];
  codeLabel: string;
  code: string;
}

export type { StreamCardContent, TimerSlice };
