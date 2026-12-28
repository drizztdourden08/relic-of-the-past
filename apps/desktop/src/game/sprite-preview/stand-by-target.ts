/* @layer bridge-wasm @kind logic */
import { TELEPORT_FLAG, devTeleport } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { wakeSprite } from './wake-sprite';

const typesOf = ({ cast }: SpriteTargetRecord): number[] =>
  cast.flatMap((member) => (member.by === 'sprite' ? [member.spriteType] : []));

const slotOf = (module: EmscriptenModule, types: readonly number[]): number | undefined =>
  types.map((type) => devTeleport.findSprite(module, type)).find((slot) => slot >= 0);

const standByTarget = (module: EmscriptenModule, target: SpriteTargetRecord): boolean => {
  const types = typesOf(target);
  if (slotOf(module, types) === undefined) wakeSprite(module, types);
  const slot = slotOf(module, types);
  if (slot === undefined) return false;
  const { at, facing, layer } = devTeleport.frontOfSprite(module, slot);
  const floor = layer === 'lower' ? TELEPORT_FLAG.layerLower : TELEPORT_FLAG.layerUpper;
  if (at) devTeleport.placeLink(module, at, facing, floor | TELEPORT_FLAG.keepSprites);
  return true;
};

export { standByTarget };
