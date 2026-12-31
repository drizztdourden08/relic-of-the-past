/* @layer shared-game @kind logic */
import { MALFORMED_SLOT_DATA } from './archipelago.constants';
import { PLAYABLE_WORLDS } from './playable-worlds.constants';
import { isRecord, parseMedallions, parseOptions, parsePreRolled, parseTelepathicHints } from './slot-data-fields';
import type { ParsedSlotData } from './slot-data.type';
import { worldVersionMessage } from './world-version-message';

const parseSlotData = (raw: unknown): ParsedSlotData => {
  if (!isRecord(raw)) return MALFORMED_SLOT_DATA;
  const { worldVersion, deathLink } = raw;
  if (typeof worldVersion !== 'string') return MALFORMED_SLOT_DATA;
  if (!PLAYABLE_WORLDS.has(worldVersion)) return { kind: 'version', message: worldVersionMessage(worldVersion) };
  const options = parseOptions(raw.options);
  const medallions = parseMedallions(raw.medallions);
  if (options === null || medallions === null) return MALFORMED_SLOT_DATA;
  const preRolled = parsePreRolled(raw.preRolled);
  const telepathicHints = parseTelepathicHints(raw.telepathic_hints);
  return {
    kind: 'ok',
    slotData: {
      worldVersion,
      ...(typeof raw.seed === 'string' ? { seed: raw.seed } : {}),
      options,
      medallions,
      deathLink: deathLink === true || deathLink === 1,
      ...(preRolled !== undefined ? { preRolled } : {}),
      ...(telepathicHints !== undefined ? { telepathicHints } : {}),
    },
  };
};

export { parseSlotData };
