/* @layer bridge-wasm @kind logic */
import { BUILDINGS, CAPPED, LYING, PLATEAUS, TERRACED } from './snow-things.constants';
import type { ThingForm } from './snow-things.type';

const formOfThing = (name: string): ThingForm | null => {
  if (LYING.test(name)) return 'lying';
  if (TERRACED.test(name)) return 'terrace';
  if (PLATEAUS.test(name)) return 'plateau';
  return CAPPED.test(name) && !BUILDINGS.test(name) ? 'cap' : null;
};

export { formOfThing };
