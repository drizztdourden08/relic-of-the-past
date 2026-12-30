/* @layer bridge-wasm @kind logic */
import { HURRY_MS } from './live-scene.constants';

const inAHurry = (isHurry: boolean, goOn: () => boolean): void => {
  const from = performance.now();
  while (goOn() && isHurry && performance.now() - from < HURRY_MS);
};

export { inAHurry };
