/* @layer shared-game @kind logic */
import { getDungeon } from '@rotp/game-data';
import { fillText } from '../receipt-voice';
import { SEWERS_RECORD, SEWERS_SUB_AREA } from './location-text.constants';
import type { CheckRecord } from '@rotp/game-data';
import type { NamedVoice } from './location-text.type';

const areaTextOf = (check: CheckRecord, { nameOf }: NamedVoice): string | undefined => {
  const { dungeonId, subArea } = check;
  if (dungeonId === undefined || subArea === '') return undefined;
  if (subArea !== undefined) return subArea === SEWERS_SUB_AREA ? nameOf(SEWERS_RECORD) ?? subArea : subArea;
  return nameOf(dungeonId) ?? getDungeon(dungeonId).name;
};

const checkText = (check: CheckRecord, voice: NamedVoice): string => {
  const place = voice.nameOf(check.id) ?? check.name;
  const area = areaTextOf(check, voice);
  return area === undefined || place.startsWith(area) ? place : fillText(voice.names.inDungeon, { area, place });
};

export { checkText };
