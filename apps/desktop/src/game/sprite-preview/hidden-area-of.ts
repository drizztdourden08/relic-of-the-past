/* @layer bridge-wasm @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { HIDDEN_AREAS } from './hidden-area.constants';
import { spriteTypesOf } from './sprite-types-of';

const hiddenAreaOf = (target: SpriteTargetRecord): string | undefined =>
  spriteTypesOf(target).map((type) => HIDDEN_AREAS[type]).find((area) => area !== undefined);

export { hiddenAreaOf };
