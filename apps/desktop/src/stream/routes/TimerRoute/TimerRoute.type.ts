/* @layer renderer-app @kind types */
import type { StreamSlices } from '@rotp/stream-views';

type TimerSlice = StreamSlices['timer'];

interface TimerClockProps { timer: TimerSlice }

export type { TimerClockProps, TimerSlice };
