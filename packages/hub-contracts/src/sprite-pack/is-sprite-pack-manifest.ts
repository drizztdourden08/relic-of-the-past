/* @layer shared-storage @kind logic */
import { isBasedOn } from '../hud-pack/is-based-on';
import { PACK_KEY_RE } from '../hud-pack/hud-pack.constants';
import { hasPackTexts } from '../validation/has-pack-texts';
import { isListOf } from '../validation/is-list-of';
import { isRecord } from '../validation/is-record';
import { isSpriteReplacement } from './is-sprite-replacement';
import {
  MAX_ROOM_PATCHES, MAX_SPRITE_PREVIEWS, MAX_SPRITE_REPLACEMENTS, ROOM_PATCH_RE, SPRITE_PACK_FORMAT,
  SPRITE_PACK_FORMAT_VERSION, SPRITE_PACK_TEXT_LIMITS, SPRITE_PREVIEW_RE,
} from './sprite-pack.constants';
import type { SpritePackManifest } from './sprite-pack.type';

const matches = (value: unknown, pattern: RegExp): boolean => typeof value === 'string' && pattern.test(value);

const isRoomPatchId = (value: unknown): boolean => matches(value, ROOM_PATCH_RE);

const isPreviewPath = (value: unknown): boolean => matches(value, SPRITE_PREVIEW_RE);

const isSpritePackManifest = (value: unknown): value is SpritePackManifest =>
  isRecord(value)
  && value.format === SPRITE_PACK_FORMAT
  && value.formatVersion === SPRITE_PACK_FORMAT_VERSION
  && matches(value.id, PACK_KEY_RE)
  && hasPackTexts(value, SPRITE_PACK_TEXT_LIMITS)
  && (value.basedOn === undefined || isBasedOn(value.basedOn))
  && isListOf(value.replacements, MAX_SPRITE_REPLACEMENTS, isSpriteReplacement)
  && isListOf(value.roomPatches, MAX_ROOM_PATCHES, isRoomPatchId)
  && isListOf(value.previews, MAX_SPRITE_PREVIEWS, isPreviewPath);

export { isSpritePackManifest };
