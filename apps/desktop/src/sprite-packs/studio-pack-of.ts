/* @layer renderer-lib @kind logic */
import { copyRefusal } from '@rotp/hub-contracts';
import type { OrderedSpritePack } from '@rotp/packs';
import type { TargetArtMap } from '@app/game/sprite-packs';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { studioReplacementOf } from './studio-replacement-of';

const studioPackOf = async ({ packId, content }: OrderedSpritePack, art: TargetArtMap): Promise<StudioPack> => {
  const { name, author, version, license, description, replacements, roomPatches } = content.manifest;
  const read = await Promise.all(replacements.map((replacement) => studioReplacementOf(content, replacement, art)));
  return {
    id: packId, name, author, version, license, description, roomPatches,
    origin: 'mine',
    on: false,
    edited: false,
    mayRepackage: copyRefusal(license) === null,
    replacements: read.filter((replacement) => replacement !== null),
  };
};

export { studioPackOf };
