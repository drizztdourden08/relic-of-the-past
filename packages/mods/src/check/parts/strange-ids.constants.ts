/* @layer packages @kind constants */
import { allSpriteTargets } from '@rotp/game-data';
import { readSpritePack } from '@rotp/packs';
import type { ContentKind } from '../../content/mod-content.type';
import type { FindingProblem } from '../mod-finding.type';
import { musicFaults } from './music-faults';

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
  music: musicFaults,
};

export { STRANGE_IDS };
