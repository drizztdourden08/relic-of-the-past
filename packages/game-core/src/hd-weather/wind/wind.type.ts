/* @layer bridge-wasm @kind types */
type Push = readonly [x: number, y: number];

interface Wind {
  push: Push;
  drift: Push;
}

interface Air {
  strength: number;
  way: Push;
  wave: number;
}

export type { Air, Wind };
