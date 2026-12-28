/* @layer renderer-app @kind types */
import type { TimerSlice } from '@rotp/stream-views';

type RunViewStatus = TimerSlice['status'];

interface TimerBoardProps {
  timer: TimerSlice;
  clock: 'real' | 'game';
  rows: number;
}

type TimerDigitsProps = Omit<TimerBoardProps, 'rows'>;

export type { RunViewStatus, TimerBoardProps, TimerDigitsProps };
