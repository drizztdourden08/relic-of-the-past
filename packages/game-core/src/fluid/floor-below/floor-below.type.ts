/* @layer bridge-wasm @kind types */
import type { PictureNow, TrueCore } from '../places/places.type';
import type { SecondCore } from '../second-core';

type FloorBelowOptions = { core: TrueCore; second: SecondCore; flags: () => number };

type FloorBelowKeeper = { step: (picture: PictureNow) => boolean; rest: () => void };

export type { FloorBelowKeeper, FloorBelowOptions };
