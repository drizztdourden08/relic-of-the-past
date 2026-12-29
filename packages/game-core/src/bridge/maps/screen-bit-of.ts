/* @layer bridge-wasm @kind logic */
import { FIRST_SPECIAL_AREA, SPECIAL_AREAS } from './map-memory.constants';

const screenBitOf = (screen: number): number => {
  if (screen < FIRST_SPECIAL_AREA) return screen;
  const special = SPECIAL_AREAS.findIndex((area) => area === screen);
  return special < 0 ? -1 : FIRST_SPECIAL_AREA + special;
};

export { screenBitOf };
