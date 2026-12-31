/* @layer bridge-wasm @kind type */
import type { Flight } from '../flight';
import type { FloorBelowKeeper } from '../floor-below';
import type { LandPictures } from '../land-pictures';
import type { SecondCore } from '../second-core';
import type { Sleepers } from './create-sleepers.type';
import type { TrueCore } from './places.type';

type PlacesOptions = { core: TrueCore; seconds: readonly SecondCore[]; pictures: LandPictures; below: FloorBelowKeeper; isOpen: (from: number, to: number) => boolean; flags: () => number; flight: Flight };

type PlacesParts = PlacesOptions & { sleepers: Sleepers };

export type { PlacesOptions, PlacesParts };
