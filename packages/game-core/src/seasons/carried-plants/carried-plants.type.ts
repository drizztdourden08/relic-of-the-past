/* @layer bridge-wasm @kind types */
import type { CoreCast } from '../../shadow-casting/core-frame';

type OwnDice = readonly [first: number, second: number];

interface CarriedPlant {
  number: number;
  left: number;
  top: number;
  own: OwnDice;
}

interface CarriedFrame {
  casts: readonly CoreCast[];
  left: number;
  top: number;
}

export type { CarriedFrame, CarriedPlant, OwnDice };
