/* @layer shared-storage @kind logic */
import { isRecord } from '../validation/is-record';
import { SPRITE_PACK_TEXT_LIMITS } from './sprite-pack.constants';
import type { SpriteCredit } from './sprite-pack.type';

const isCreditText = (value: unknown): boolean => typeof value === 'string' && value.length <= SPRITE_PACK_TEXT_LIMITS.credit;

const isSpriteCredit = (value: unknown): value is SpriteCredit =>
  isRecord(value) && [value.name, value.pack, value.license].every(isCreditText);

export { isSpriteCredit };
