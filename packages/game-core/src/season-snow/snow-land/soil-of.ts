/* @layer bridge-wasm @kind logic */
import { KIND } from '../../hd-ground/ground-kinds/ground-kinds.constants';
import { PAVED_KINDS, SOIL } from './snow-land.constants';

const soilOf = (kind: number): number => {
  if (kind === KIND.tall) return SOIL.tall;
  if (PAVED_KINDS.has(kind)) return SOIL.paved;
  return kind === KIND.dirt ? SOIL.dirt : SOIL.meadow;
};

export { soilOf };
