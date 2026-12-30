/* @layer bridge-wasm @kind types */
import type { BodyPast, Splash } from './water-life.type';

interface Followed {
  past: BodyPast;
  splash: Splash | null;
}

export type { Followed };
