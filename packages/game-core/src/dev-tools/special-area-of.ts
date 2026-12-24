/* @layer bridge-wasm @kind logic */
import { SPECIAL_AREAS } from './overworld-screens.constants';
import type { SpecialArea } from './overworld-screens.type';

const specialAreaOf = (index: number): SpecialArea | undefined =>
  SPECIAL_AREAS.find((area) => area.room === index) ?? SPECIAL_AREAS.find((area) => area.screens.includes(index));

export { specialAreaOf };
