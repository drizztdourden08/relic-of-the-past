/* @layer bridge-wasm @kind logic */
import { DARK_WORLD_BIT } from '../../seasons/season-land/season-land.constants';
import type { CoverKind } from './snow-land.type';

const coverOf = (area: number): CoverKind => ((area & DARK_WORLD_BIT) !== 0 ? 'ash' : 'snow');

export { coverOf };
