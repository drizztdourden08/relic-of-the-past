/* @layer renderer-app @kind types */
import type { StreamCardContent, TimerSlice } from '@rotp/stream-views';

interface ClockedCardProps {
  card: StreamCardContent;
  timer: TimerSlice;
}

export type { ClockedCardProps };
