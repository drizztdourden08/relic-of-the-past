/* @layer bridge-wasm @kind type */
import type { TrueCore } from '../places/places.type';
import type { SecondCore } from '../second-core';

type LandPicturesOptions = { core: TrueCore; second: SecondCore; flags: () => number; mostScreens: number };

export type { LandPicturesOptions };
