/* @layer bridge-wasm @kind types */
interface ShownSeason {
  autumn: number;
  spring: number;
  cover: number;
  isDark: boolean;
}

interface SeasonNow {
  tell: (part: Partial<ShownSeason>) => void;
  get: () => ShownSeason;
}

export type { SeasonNow, ShownSeason };
