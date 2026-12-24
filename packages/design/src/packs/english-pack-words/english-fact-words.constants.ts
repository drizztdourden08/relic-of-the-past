/* @layer renderer-components @kind constants */
import type { EntryWords } from '../language/compounds/entry';
import { plural } from './plural';

const ENGLISH_FACT_WORDS: EntryWords['facts'] = {
  labels: {
    who: 'triggered by',
    where: 'where',
    also: 'or possibly',
    trigger: 'trigger',
    source: 'source',
    blocks: 'boxes',
    lines: 'lines',
    variables: 'names',
    contains: 'contains',
  },
  none: 'none',
  noSource: 'not recorded for this line',
  noRecord: 'not recorded',
  blockEnds: { wait: 'button', 'message-end': 'end of the message' },
  speakers: {
    follower: 'the companion behind the player',
    place: 'something to read',
    room: 'a voice from afar',
    'cursor-frame': 'the choice cursor',
    engine: 'the game',
  },
  native: ({ kind, code }) => `${kind} ${code}`,
  playerName: 'the player\'s name',
  digits: (count) => plural(count, 'number digit'),
  names: (names) => `${names.length === 1 ? 'name' : 'names'} ${names.join(', ')}`,
  waits: (count) => (count === 1 ? '1 wait for a button' : `${count} waits for a button`),
  pauses: (count) => plural(count, 'pause'),
};

export { ENGLISH_FACT_WORDS };
