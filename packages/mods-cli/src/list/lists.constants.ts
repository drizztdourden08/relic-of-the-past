/* @layer packages @kind constants */
import { SPRITE_MANIFEST, allSpriteTargets, msuTrackName } from '@rotp/game-data';
import { HUD_ART, HUD_VARIABLES } from '@rotp/hud';
import { nameCatalog } from '@rotp/languages';
import { HUD_MESSAGES, ICON_NAMES } from '../facts/app-facts.constants';
import { doorLines } from './door-lines';
import { enemyLines } from './enemy-lines';
import { objectLines } from './object-lines';
import { roomLines } from './room-lines';
import { spriteLine } from './sprite-line';

const LAST_SONG = 200;

const LISTS: ReadonlyMap<string, () => string[]> = new Map([
  ['names', () => nameCatalog.all().map(({ key, category, label }) => `${key}  (${category}) ${label}`)],
  ['sprites', () => allSpriteTargets().map(spriteLine)],
  ['enemies', enemyLines],
  ['songs', () => Array.from({ length: LAST_SONG }, (_, at) => at + 1).flatMap((song) => (msuTrackName(song) === null ? [] : [`${song}  ${msuTrackName(song) ?? ''}`]))],
  ['rooms', roomLines],
  ['objects', objectLines],
  ['doors', doorLines],
  ['icons', () => [...ICON_NAMES]],
  ['hud-values', () => HUD_VARIABLES.map(({ name, note }) => `${name}  ${HUD_MESSAGES[note.key.replace(/^hud:/, '')] ?? ''}`)],
  ['hud-pictures', () => [...Object.keys(HUD_ART), ...SPRITE_MANIFEST.map(({ file }) => file)]],
]);

export { LISTS };
