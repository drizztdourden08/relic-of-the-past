/* @layer bridge-wasm @kind types */
type Rgb = readonly [red: number, green: number, blue: number];

interface HoleMood {
  mist: readonly [far: Rgb, middle: Rgb, near: Rgb];
  glint: Rgb;
  life: number;
}

export type { HoleMood, Rgb };
