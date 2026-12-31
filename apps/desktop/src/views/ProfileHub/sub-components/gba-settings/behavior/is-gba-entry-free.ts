/* @layer renderer-components @kind logic */
import { KEPT_BY_PRESETS } from '@rotp/features';
import type { GbaEntry } from '@rotp/features';
import type { GbaFacts } from './is-gba-entry-free.type';

const isGbaEntryFree = ({ id, needs, seeds }: GbaEntry, { hasCartridge, isSeed }: GbaFacts): boolean =>
  !KEPT_BY_PRESETS.has(id) && (needs === 'nothing' || hasCartridge) && (seeds !== 'seed' || !isSeed);

export { isGbaEntryFree };
