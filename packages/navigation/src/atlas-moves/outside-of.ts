/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import type { AtlasDoor } from './atlas-moves.type';

const outsideOf = ({ area }: AtlasDoor): AtlasPlaceId => `overworld:${area}`;

export { outsideOf };
