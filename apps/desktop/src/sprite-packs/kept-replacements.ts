/* @layer renderer-lib @kind logic */
import type { SpritePackContent } from '@rotp/packs';
import type { TargetArtMap } from '@app/game/sprite-packs';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import type { StoredReplacement } from './sprite-packs.type';
import { studioReplacementOf } from './studio-replacement-of';

const keptReplacements = async (
  stored: SpritePackContent, pack: StudioPack, art: TargetArtMap,
): Promise<StoredReplacement[]> => {
  const drawn = new Set(pack.replacements.map(({ target }) => target));
  const kept: StoredReplacement[] = [];
  for (const replacement of stored.manifest.replacements) {
    if (drawn.has(replacement.target)) continue;
    if (await studioReplacementOf(stored, replacement, art)) continue;
    kept.push({ replacement, sheet: replacement.sheet === undefined ? null : stored.sheets[replacement.sheet] ?? null });
  }
  return kept;
};

export { keptReplacements };
