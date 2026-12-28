/* @layer bridge-wasm @kind logic */
import { allSpriteTargets } from '@rotp/game-data';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { OrderedSpritePack } from '@rotp/packs';

const targetsOfPacks = (packs: readonly OrderedSpritePack[]): SpriteTargetRecord[] => {
  const wanted = new Set(packs.flatMap(({ content }) => content.manifest.replacements.map(({ target }) => target)));
  return allSpriteTargets().filter(({ id }) => wanted.has(id));
};

export { targetsOfPacks };
