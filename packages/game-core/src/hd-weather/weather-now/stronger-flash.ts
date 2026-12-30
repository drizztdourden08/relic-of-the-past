/* @layer bridge-wasm @kind logic */
import type { Flash } from '../storm';

const strongerFlash = (story: Flash, shower: Flash): Flash => (story.strength > 0 ? story : shower);

export { strongerFlash };
