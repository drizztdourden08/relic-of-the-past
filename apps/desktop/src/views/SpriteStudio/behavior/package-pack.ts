/* @layer renderer-components @kind logic */
import type { StudioPack, StudioPackageRequest } from '../SpriteStudio.type';

const packagePack = (id: string, request: StudioPackageRequest, packs: readonly StudioPack[]): StudioPack => {
  const sources = request.picks.flatMap((pick) => {
    const pack = packs.find((candidate) => candidate.id === pick.packId);
    return pack ? [{ pack, target: pick.target }] : [];
  });
  return {
    id,
    name: request.name,
    author: request.author,
    version: '1.0.0',
    license: request.license,
    description: '',
    origin: 'mine',
    on: false,
    edited: true,
    mayRepackage: true,
    replacements: sources.flatMap(({ pack, target }) => pack.replacements.filter((replacement) => replacement.target === target)),
    roomPatches: sources.flatMap(({ pack, target }) => pack.roomPatches.filter((patch) => patch === target)),
  };
};

export { packagePack };
