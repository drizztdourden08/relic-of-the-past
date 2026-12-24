/* @layer shared-storage @kind logic */
import type { BasedOn } from '@rotp/game-data';
import { isRecord } from '../validation/is-record';
import { HUD_PACK_TEXT_LIMITS } from './hud-pack.constants';

const isBasedOn = (value: unknown): value is BasedOn => {
  if (!isRecord(value)) return false;
  const { itemId, name, author, license, semver } = value;
  return [itemId, name, author, license, semver]
    .every((text) => typeof text === 'string' && text.length <= HUD_PACK_TEXT_LIMITS.credit);
};

export { isBasedOn };
