/* @layer bridge-wasm @kind logic */
import { hasTiles } from './has-tiles';
import { landsToCome } from './lands-to-come';
import { openBeside } from './open-beside';

const waitsForBeside = (area: number): boolean => {
  const coming = landsToCome();
  return coming.length > 0 && openBeside(area).some((next) => coming.includes(next) && !hasTiles(next));
};

export { waitsForBeside };
