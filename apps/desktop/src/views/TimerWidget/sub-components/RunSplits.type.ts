/* @layer renderer-widgets @kind types */
import type { SplitRow } from '@rotp/run-record';
import type { LargeClock } from '../TimerWidget.type';

interface RunSplitsProps {
  rows: readonly SplitRow[];
  large: LargeClock;
  count: number;
}

export type { RunSplitsProps };
