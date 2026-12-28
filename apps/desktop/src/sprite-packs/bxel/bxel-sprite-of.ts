/* @layer renderer-lib @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { gamePalettesOf } from '@rotp/packs';
import type { BxelSprite } from '@rotp/packs';
import type { TargetArtMap } from '@app/game/sprite-packs';
import type { StudioReplacement } from '@app/stores/sprite-studio-store';

const bxelSpriteOf = (
  target: SpriteTargetRecord, replacement: StudioReplacement | undefined, art: TargetArtMap,
): BxelSprite | null => {
  const game = art.get(target.id);
  if (!game) return null;
  const read = gamePalettesOf(art);
  const cells = Object.fromEntries(game.cells.flatMap(({ id, pixels }) => (pixels ? [[id, pixels] as const] : [])));
  const palettes = Object.fromEntries(target.palettes.map(({ id }) => [id, read(target.id, id) ?? []]));
  return {
    target,
    cells: { ...cells, ...replacement?.cells },
    palettes: { ...palettes, ...replacement?.palettes },
  };
};

export { bxelSpriteOf };
