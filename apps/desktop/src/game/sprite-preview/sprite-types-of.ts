/* @layer bridge-wasm @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';

const spriteTypesOf = ({ cast }: SpriteTargetRecord): number[] =>
  cast.flatMap((member) => (member.by === 'sprite' ? [member.spriteType] : []));

export { spriteTypesOf };
