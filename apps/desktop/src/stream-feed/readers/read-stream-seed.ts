/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { seedBook } from '../books/seed-book';
import { cardForStream } from './card-for-stream';

const readStreamSeed = (): StreamSlices['seed'] => {
  const seed = seedBook.current();
  return { card: seed === null ? null : cardForStream({ run: null, seed, face: 'seed' }) };
};

export { readStreamSeed };
