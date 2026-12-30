/* @layer bridge-wasm @kind types */
import type { Body, BodyPast, Splash } from './water-life.type';

interface Moved {
  body: Body;
  before: BodyPast | undefined;
  past: BodyPast;
  splash: Splash | null;
}

export type { Moved };
