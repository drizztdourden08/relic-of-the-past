/* @layer renderer-lib @kind logic */
import type { SpritePackContent } from '@rotp/packs';
import type { TargetArtMap } from '@app/game/sprite-packs';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { keptReplacements } from './kept-replacements';
import { storedReplacementOf } from './stored-replacement-of';

const contentOfStudioPack = async (
  stored: SpritePackContent, pack: StudioPack, art: TargetArtMap,
): Promise<SpritePackContent> => {
  const { name, author, version, license, description, roomPatches } = pack;
  const before = new Map(stored.manifest.replacements.map((replacement) => [replacement.target, replacement]));
  const written = [
    ...await keptReplacements(stored, pack, art),
    ...pack.replacements.map((drawn) => storedReplacementOf(drawn, before.get(drawn.target), art)),
  ];
  const sheets = written.flatMap(({ replacement, sheet }) =>
    (replacement.sheet !== undefined && sheet ? [[replacement.sheet, sheet] as const] : []));
  const replacements = written.map(({ replacement }) => replacement);
  return {
    ...stored,
    manifest: { ...stored.manifest, name, author, version, license, description, roomPatches, replacements },
    sheets: Object.fromEntries(sheets),
  };
};

export { contentOfStudioPack };
