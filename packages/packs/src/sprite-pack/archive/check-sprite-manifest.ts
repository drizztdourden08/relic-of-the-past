/* @layer shared-storage @kind logic */
import { SPRITE_PACK_FORMAT, SPRITE_PACK_FORMAT_VERSION, isSpritePackManifest } from '@rotp/hub-contracts';
import type { SpritePackManifest } from '@rotp/hub-contracts';
import { SpritePackError } from '../problem/sprite-pack-error';
import { SPRITE_DETAIL_MAX } from '../sprite-pack.constants';
import { unsafeSpriteText } from './unsafe-sprite-text';

const isNewer = (value: unknown): boolean => {
  if (typeof value !== 'object' || value === null) return false;
  const { format, formatVersion } = value as { format?: unknown; formatVersion?: unknown };
  return format === SPRITE_PACK_FORMAT && typeof formatVersion === 'number' && formatVersion > SPRITE_PACK_FORMAT_VERSION;
};

const checkSpriteManifest = (bytes: Uint8Array | null): SpritePackManifest => {
  if (!bytes) throw new SpritePackError('not-a-pack');
  let value: unknown = null;
  try {
    value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)) as unknown;
  } catch {
    throw new SpritePackError('bad-manifest');
  }
  if (isNewer(value)) throw new SpritePackError('newer');
  if (!isSpritePackManifest(value)) throw new SpritePackError('bad-manifest');
  const unsafe = unsafeSpriteText(value);
  if (unsafe !== null) throw new SpritePackError('unsafe', unsafe.slice(0, SPRITE_DETAIL_MAX));
  return value;
};

export { checkSpriteManifest };
