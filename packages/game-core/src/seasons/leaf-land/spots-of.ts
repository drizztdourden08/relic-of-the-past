/* @layer bridge-wasm @kind logic */
import type { LeafSpot } from './leaf-land.type';

const spotsOf = (many: number, make: () => LeafSpot | null): LeafSpot[] => Array.from({ length: Math.floor(many) }, make).filter((made) => made !== null);

export { spotsOf };
