/* @layer shared-types @kind types */
interface CyclePoint {
  hour: number;
  mood: string;
}

interface DayCycles {
  light: CyclePoint[];
  dark: CyclePoint[];
}

type LightTime = 'moves' | 'story' | 'fixed';

interface ClockSetting {
  mode: LightTime;
  hour: number;
  dayMinutes: number;
}

export type { ClockSetting, CyclePoint, DayCycles, LightTime };
