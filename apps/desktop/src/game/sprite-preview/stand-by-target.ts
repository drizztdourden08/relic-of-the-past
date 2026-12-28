/* @layer bridge-wasm @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { SpriteTargetRecord } from '@rotp/game-data';

const typesOf = ({ cast }: SpriteTargetRecord): number[] =>
  cast.flatMap((member) => (member.by === 'sprite' ? [member.spriteType] : []));

const standByTarget = (module: EmscriptenModule, target: SpriteTargetRecord): boolean => {
  const slot = typesOf(target).map((type) => devTeleport.findSprite(module, type)).find((found) => found >= 0);
  if (slot === undefined) return false;
  const { at, facing } = devTeleport.frontOfSprite(module, slot);
  if (at) devTeleport.placeLink(module, at, facing);
  return true;
};

export { standByTarget };
