/* @layer renderer-widgets @kind types */
import type { RunView } from '@rotp/run-record';
import type { LargeClock } from '../TimerWidget.type';

interface RunClocksProps {
  view: RunView;
  large: LargeClock;
}

export type { RunClocksProps };
