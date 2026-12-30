/* @layer bridge-wasm @kind types */
type Push = readonly [x: number, y: number];

interface Wind {
  push: Push;
  drift: Push;
}

export type { Push, Wind };
