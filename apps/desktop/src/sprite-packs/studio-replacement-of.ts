/* @layer renderer-lib @kind logic */
import { getSpriteTarget } from '@rotp/game-data';
import type { SpriteReplacement } from '@rotp/hub-contracts';
import { cellsOfSheet, gamePalettesOf } from '@rotp/packs';
import type { SpritePackContent } from '@rotp/packs';
import type { TargetArtMap } from '@app/game/sprite-packs';
import type { StudioReplacement } from '@app/stores/sprite-studio-store';

const studioReplacementOf = async (
  { sheets }: SpritePackContent, replacement: SpriteReplacement, art: TargetArtMap,
): Promise<StudioReplacement | null> => {
  const target = getSpriteTarget(replacement.target);
  if (!target) return null;
  const cells = await cellsOfSheet({ target, replacement, sheets, gamePalettes: gamePalettesOf(art) });
  if (!cells) return null;
  return {
    target: target.id,
    cells: Object.fromEntries(cells.map(({ id, pixels }) => [id, pixels])),
    palettes: replacement.palettes,
  };
};

export { studioReplacementOf };
