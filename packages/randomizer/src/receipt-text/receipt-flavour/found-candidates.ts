/* @layer shared-game @kind logic */
import { ENGLISH_VOICE, fillLines } from '../receipt-voice';
import { flavourMomentOf } from './flavour-moment-of';
import type { FlavourLines, FlavourParams } from './receipt-flavour.type';

const foundCandidates = (params: FlavourParams): readonly string[] => {
  const { key, label, source, voice = ENGLISH_VOICE } = params;
  const flavour: FlavourLines = voice.texts.flavours[key];
  const lines = flavour[flavourMomentOf(params)] ?? flavour.plain;
  return fillLines(lines, { item: label, place: source }, voice);
};

export { foundCandidates };
