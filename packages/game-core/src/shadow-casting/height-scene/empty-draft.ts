/* @layer bridge-wasm @kind logic */
import type { SceneDraft } from './height-scene.type';

const emptyDraft = (width: number, height: number): SceneDraft => {
  const cells = width * height;
  return {
    width, height,
    rise: new Float32Array(cells),
    footing: new Float32Array(cells),
    normalX: new Float32Array(cells),
    normalY: new Float32Array(cells),
    plan: new Float32Array(cells),
    stands: new Float32Array(cells),
    hangFrom: new Float32Array(cells),
    hangTo: new Float32Array(cells),
    hangLeaves: new Uint8Array(cells),
    hangAbove: new Float32Array(cells).fill(NaN),
    leaves: new Uint8Array(cells),
    planLeaves: new Uint8Array(cells),
    tint: null,
    glow: new Uint8Array(cells),
    feet: new Uint8Array(cells),
    sky: new Uint8Array(cells),
    water: new Uint8Array(cells),
  };
};

export { emptyDraft };
