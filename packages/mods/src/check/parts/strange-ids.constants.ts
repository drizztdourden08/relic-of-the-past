/* @layer packages @kind constants */
import { allSpriteTargets } from '@rotp/game-data';
import { nameCatalog, readNamePack } from '@rotp/languages';
import { readSpritePack } from '@rotp/packs';
import type { ContentKind } from '../../content/mod-content.type';
import type { FindingProblem } from '../mod-finding.type';

const STRANGE_IDS: Readonly<Partial<Record<ContentKind, (bytes: Uint8Array) => Promise<FindingProblem[]>>>> = {
  sprites: async (bytes) => {
    const known = new Map(allSpriteTargets().map(({ id, palettes }) => [id as string, new Set(palettes.map((palette) => palette.id as string))]));
    const { replacements } = (await readSpritePack(bytes)).manifest;
    return replacements.flatMap(({ target, palettes }) => {
      const own = known.get(target);
      if (own === undefined) return [{ kind: 'unknown-target', detail: target }];
      return Object.keys(palettes).filter((id) => !own.has(id)).map((id) => ({ kind: 'unknown-target', detail: `${target} ${id}` }));
    });
  },
  names: async (bytes) => {
    const { pack } = await readNamePack(bytes);
    const own = new Set(pack.declares.map(({ key }) => key));
    const used = new Set(Object.values(pack.values).flatMap((names) => Object.keys(names)));
    return [...used].filter((key) => !own.has(key) && nameCatalog.find(key) === null).map((key) => ({ kind: 'unknown-name', detail: key }));
  },
};

export { STRANGE_IDS };
