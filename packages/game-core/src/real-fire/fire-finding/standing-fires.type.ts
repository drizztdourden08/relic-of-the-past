/* @layer bridge-wasm @kind type */
import type { FireSpot } from '../real-fire.type';

type StandingFire = Omit<FireSpot, 'id'>;

export type { StandingFire };
