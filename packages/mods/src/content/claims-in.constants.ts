/* @layer packages @kind constants */
import { readNamePack } from '@rotp/languages';
import { readSpritePack } from '@rotp/packs';
import { MUSIC_CLAIM } from './mod-content.constants';
import type { ContentKind } from './mod-content.type';

const CLAIMS_IN: Readonly<Record<ContentKind, (bytes: Uint8Array) => Promise<string[]>>> = {
  sprites: async (bytes) => {
    const { replacements, roomPatches } = (await readSpritePack(bytes)).manifest;
    return [...replacements.map(({ target }) => `sprite:${target}`), ...roomPatches.map((patch) => `room:${patch}`)];
  },
  names: async (bytes) => {
    const { pack } = await readNamePack(bytes);
    return Object.entries(pack.values).flatMap(([language, names]) => Object.keys(names).map((key) => `name:${language}:${key}`));
  },
  music: () => Promise.resolve([MUSIC_CLAIM]),
};

export { CLAIMS_IN };
