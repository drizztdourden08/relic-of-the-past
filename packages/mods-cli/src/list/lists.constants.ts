/* @layer packages @kind constants */
import { SPRITE_MANIFEST, allSpriteTargets } from '@rotp/game-data';
import { HUD_ART, HUD_VARIABLES } from '@rotp/hud';
import { nameCatalog } from '@rotp/languages';
import { HUD_MESSAGES } from '../facts/app-facts.constants';

const LISTS: ReadonlyMap<string, () => string[]> = new Map([
  ['names', () => nameCatalog.all().map(({ key, category, label }) => `${key}  (${category}) ${label}`)],
  ['sprites', () => allSpriteTargets().map(({ id, palettes, cells }) => `${id}  palettes: ${palettes.map((palette) => palette.id).join(', ')}  cells: ${cells.length}`)],
  ['hud-values', () => HUD_VARIABLES.map(({ name, note }) => `${name}  ${HUD_MESSAGES[note.key.replace(/^hud:/, '')] ?? ''}`)],
  ['hud-pictures', () => [...Object.keys(HUD_ART), ...SPRITE_MANIFEST.map(({ file }) => file)]],
]);

export { LISTS };
