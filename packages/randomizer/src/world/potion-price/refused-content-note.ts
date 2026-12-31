/* @layer shared-game @kind logic */
import { optionText } from '../options/option-text';
import { blockedContentNote } from './blocked-content-note';
import { FAIRIES_NOTE } from './refused-content-note.constants';
import type { BottleContentRow } from '../shops/shop-price.type';

const refusedContentNote = ({ content, label }: BottleContentRow): string =>
  (content === 'fairy' ? optionText(FAIRIES_NOTE) : blockedContentNote(label));

export { refusedContentNote };
