/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import type { AtlasDoor } from './atlas-moves.type';

const insideOf = ({ room }: AtlasDoor): AtlasPlaceId => `room:${room}`;

export { insideOf };
