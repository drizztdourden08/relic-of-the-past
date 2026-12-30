/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';

const staysLink = ({ places, place }: AtlasGraph, from: number, to: number): boolean => {
  const [here, there] = [places[valueAt(place, from)], places[valueAt(place, to)]];
  const goesOut = here?.indoors === true && there?.indoors === false;
  return there?.isDarkWorld === true && !goesOut;
};

export { staysLink };
