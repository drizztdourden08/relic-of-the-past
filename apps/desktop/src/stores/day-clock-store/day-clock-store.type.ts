/* @layer renderer-stores @kind types */
interface DayClockState {
  hour: number | null;
  note: (hour: number | null) => void;
}

export type { DayClockState };
