/* @layer bridge-wasm @kind types */
import type { ShownWater } from '../water-parts';
import type { Body, BodyPast, Splash } from './water-life.type';

interface Moved {
  body: Body;
  before: BodyPast | undefined;
  past: BodyPast;
  splash: Splash | null;
  shown: ShownWater;
}

export type { Moved };
