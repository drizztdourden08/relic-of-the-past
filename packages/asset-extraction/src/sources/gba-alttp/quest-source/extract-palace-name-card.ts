/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { extractNameCards } from './extract-name-cards';
import { NAME_CARD_PALACE_MOVE, THUMB_MOVE } from './quest-source.constants';
import { thumbImmediate } from './thumb-immediate';

const extractPalaceNameCard = (rom: GbaRomReader): number => {
  const cards = extractNameCards(rom);
  const palace = thumbImmediate(rom, NAME_CARD_PALACE_MOVE, THUMB_MOVE);
  const card = cards[palace];
  if (card === undefined) throw new Error(`The palace name card index ${palace} is outside the table`);
  return card;
};

export { extractPalaceNameCard };
