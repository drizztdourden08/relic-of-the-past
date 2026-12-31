/* @layer bridge-wasm @kind types */
import type { SeasonShares } from '../season-calendar';

type Tint = readonly [red: number, green: number, blue: number];

interface SeasonLook {
  gain: Tint;
  shade: Tint;
  saturation: number;
}

type SeasonLooks = Record<keyof SeasonShares, SeasonLook>;

export type { SeasonLook, SeasonLooks, Tint };
