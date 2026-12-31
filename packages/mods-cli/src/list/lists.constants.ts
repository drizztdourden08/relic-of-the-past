/* @layer packages @kind constants */
import { SPRITE_MANIFEST, allSpriteTargets } from '@rotp/game-data';
import { HUD_ART, HUD_VARIABLES } from '@rotp/hud';
import { nameCatalog } from '@rotp/languages';
import { HUD_MESSAGES, ICON_NAMES } from '../facts/app-facts.constants';
import { spriteLine } from './sprite-line';

const LISTS: ReadonlyMap<string, () => string[]> = new Map([
  ['names', () => nameCatalog.all().map(({ key, category, label }) => `${key}  (${category}) ${label}`)],
  ['sprites', () => allSpriteTargets().map(spriteLine)],
  ['icons', () => [...ICON_NAMES]],
  ['hud-values', () => HUD_VARIABLES.map(({ name, note }) => `${name}  ${HUD_MESSAGES[note.key.replace(/^hud:/, '')] ?? ''}`)],
  ['hud-pictures', () => [...Object.keys(HUD_ART), ...SPRITE_MANIFEST.map(({ file }) => file)]],
]);

export { LISTS };
