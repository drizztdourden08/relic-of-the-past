/* @layer bridge-wasm @kind type */
import type { FireSpot } from '../real-fire.type';

type FoundFire = Omit<FireSpot, 'id' | 'hot' | 'warm'>;

export type { FoundFire };
