/* @layer bridge-wasm @kind types */
type SeasonName = 'summer' | 'autumn' | 'winter' | 'spring';

type SeasonSetting = 'off' | 'changing' | SeasonName;

interface SeasonShares {
  autumn: number;
  winter: number;
  spring: number;
}

interface Season extends SeasonShares {
  name: SeasonName;
  way: number;
}

export type { Season, SeasonName, SeasonSetting, SeasonShares };
