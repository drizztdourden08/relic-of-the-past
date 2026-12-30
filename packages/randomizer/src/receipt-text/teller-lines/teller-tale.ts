/* @layer shared-game @kind logic */
import { getArea, getCheck, getScreen } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { dungeonText, locationTextOf } from '../location-text';
import { englishName, ENGLISH_VOICE, fillLines } from '../receipt-voice';
import { TELLER_TEXTS } from './teller-texts/teller-texts.constants';
import type { ReceiptVoice } from '../receipt-voice';
import type { TellerTale } from './teller-lines.type';

const areaText = (check: CheckId, voice: ReceiptVoice): string => {
  const { dungeonId, screenId } = getCheck(check);
  if (dungeonId !== undefined) return dungeonText(dungeonId, voice);
  const areaId = screenId === undefined ? undefined : getScreen(screenId).areaId;
  if (areaId === undefined) return locationTextOf(check, voice);
  return voice.nameOf?.(areaId) ?? voice.renamed?.(areaId) ?? englishName(getArea(areaId).name);
};

const tellerTale = (tale: TellerTale, check: CheckId, voice: ReceiptVoice = ENGLISH_VOICE): readonly string[] =>
  fillLines(TELLER_TEXTS[voice.language][tale], { place: tale === 'way' ? locationTextOf(check, voice) : areaText(check, voice) }, voice);

export { tellerTale };
