/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getSpriteTarget } from '@rotp/game-data';
import { SPRITE_PACK_FILES } from '@rotp/hub-contracts';
import type { SpriteReplacement } from '@rotp/hub-contracts';
import { gamePalettesOf, sheetOfCells } from '@rotp/packs';
import type { TargetArtMap } from '@app/game/sprite-packs';
import { LocalizedError } from '@app/storage/localized-error';
import type { StudioReplacement } from '@app/stores/sprite-studio-store';

type StoredReplacement = { replacement: SpriteReplacement; sheet: Uint8Array | null };

const lowerCase = (palettes: StudioReplacement['palettes']): SpriteReplacement['palettes'] =>
  Object.fromEntries(Object.entries(palettes).map(([id, colors]) => [id, colors.map((color) => color.toLowerCase())]));

const storedReplacementOf = (drawn: StudioReplacement, before: SpriteReplacement | undefined, art: TargetArtMap): StoredReplacement => {
  const target = getSpriteTarget(drawn.target);
  if (!target) throw new LocalizedError(msg('sprite-packs:refusal.unknown-target'));
  const palettes = lowerCase(drawn.palettes);
  const base = { target: target.id, palettes, ...(before?.credit ? { credit: before.credit } : {}) };
  if (Object.keys(drawn.cells).length === 0) return { replacement: { ...base, cells: [] }, sheet: null };

  const gamePalettes = gamePalettesOf(art);
  const made = sheetOfCells({ target, cells: drawn.cells, colorsOf: (id) => palettes[id] ?? gamePalettes(target.id, id) });
  if (!made) throw new LocalizedError(msg('sprite-packs:refusal.no-palette', { detail: target.name }));
  return { replacement: { ...base, cells: made.cells, sheet: `${SPRITE_PACK_FILES.sheets}${target.id}.png` }, sheet: made.sheet };
};

export { storedReplacementOf };
export type { StoredReplacement };
