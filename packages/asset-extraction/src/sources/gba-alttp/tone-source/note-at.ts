/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import type { ToneNote } from './tone-source.type';

const noteAt = (notes: readonly ToneNote[], frame: number): ToneNote => {
  const later = notes.findIndex(note => note.frame > frame);
  const last = (later < 0 ? notes.length : later) - 1;
  return itemAt(notes, Math.max(0, last), 'Tone note');
};

export { noteAt };
