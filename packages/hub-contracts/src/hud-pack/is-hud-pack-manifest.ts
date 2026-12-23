/* @layer shared-storage @kind logic */
import { isRecord } from '../validation/is-record';
import {
  HUD_PACK_FORMAT, HUD_PACK_PARTS, HUD_PACK_TEXT_LIMITS, MAX_GAME_SPRITES, MAX_GLYPH_SETS, PACK_KEY_RE, SPRITE_NAME_RE,
} from './hud-pack.constants';
import { isBasedOn } from './is-based-on';
import { isHudGlyphSet } from './is-hud-glyph-set';
import type { HudPackManifest } from './hud-pack.type';

const isText = (value: unknown, max: number): boolean => typeof value === 'string' && value.length <= max;

const isPart = (value: unknown): boolean => (HUD_PACK_PARTS as readonly unknown[]).includes(value);

const isSpriteName = (value: unknown): boolean => typeof value === 'string' && SPRITE_NAME_RE.test(value);

const isListOf = (value: unknown, max: number, isOne: (item: unknown) => boolean): boolean =>
  Array.isArray(value) && value.length <= max && value.every(isOne);

const hasTexts = (value: Record<string, unknown>): boolean => {
  const { name, author, version, license, description } = value;
  const { short, description: long } = HUD_PACK_TEXT_LIMITS;
  return isText(name, short) && String(name).trim() !== ''
    && isText(author, short) && isText(version, short) && isText(license, short) && isText(description, long);
};

const hasIdentity = (value: Record<string, unknown>): boolean => {
  const { format, formatVersion, id } = value;
  return format === HUD_PACK_FORMAT && Number.isInteger(formatVersion) && typeof id === 'string' && PACK_KEY_RE.test(id);
};

const hasLists = (value: Record<string, unknown>): boolean => {
  const { parts, glyphSets, gameSprites } = value;
  return isListOf(parts, HUD_PACK_PARTS.length, isPart)
    && isListOf(glyphSets, MAX_GLYPH_SETS, isHudGlyphSet)
    && isListOf(gameSprites, MAX_GAME_SPRITES, isSpriteName);
};

const isHudPackManifest = (value: unknown): value is HudPackManifest =>
  isRecord(value)
  && hasIdentity(value)
  && hasTexts(value)
  && (value.basedOn === undefined || isBasedOn(value.basedOn))
  && hasLists(value);

export { isHudPackManifest };
