/* @layer renderer-components @kind constants */
import type { EntryWords, FactWords, NativeKind } from './entry-words.type';

const counted = (count: number, one: string, many: string): string => `${count} ${count === 1 ? one : many}`;

const NATIVE_WORDS: Record<NativeKind, string> = {
  type: 'type',
  pickup: 'pickup',
  companion: 'companion',
  area: 'area',
  room: 'room',
  code: 'code',
};

const FACT_WORDS: FactWords = {
  labels: {
    who: 'triggered by',
    where: 'where',
    also: 'or possibly',
    trigger: 'trigger',
    source: 'source',
    blocks: 'blocks',
    lines: 'lines',
    variables: 'names',
    contains: 'contains',
  },
  none: 'none',
  noSource: 'not recorded for this line',
  noRecord: 'not recorded',
  blockEnds: { wait: 'wait', 'message-end': 'message end' },
  speakers: {
    follower: 'the companion walking behind the player',
    place: 'a readable marker',
    room: 'remote speech, heard on a floor marker',
    'cursor-frame': 'the choice cursor',
    engine: 'the game',
  },
  native: ({ kind, code }) => `${NATIVE_WORDS[kind]} ${code}`,
  playerName: 'the player\'s name',
  digits: (count) => counted(count, 'number digit', 'number digits'),
  names: (names) => `${names.length === 1 ? 'name' : 'names'} ${names.join(', ')}`,
  waits: (count) => counted(count, 'wait for a button', 'waits for a button'),
  pauses: (count) => counted(count, 'pause', 'pauses'),
};

const ENTRY_WORDS: EntryWords = {
  unknownSource: 'source not recorded',
  unsaved: 'not saved',
  noWords: 'This line has no words.',
  close: (idLabel) => `Close ${idLabel}`,
  modes: { read: 'Read', edit: 'Edit', preview: 'Preview' },
  triggers: {
    talk: 'talk',
    sign: 'sign',
    telepathy: 'telepathy',
    'item-get': 'item get',
    menu: 'menu',
    cutscene: 'cutscene',
    system: 'system',
    'choice-cursor': 'cursor overlay',
    unknown: '',
  },
  size: (blocks, lines) => `${counted(blocks, 'block', 'blocks')} · ${counted(lines, 'line', 'lines')}`,
  options: (count) => counted(count, 'option', 'options'),
  option: ({ option, entry, when }) => `option ${option} -> #${entry}${when ? ` (${when})` : ''}`,
  fit: {
    fits: 'fits',
    tight: 'tight',
    over: (row, px) => `row ${row} over by ${px}px`,
    widest: (px, of, row) => `${px} of ${of}px on row ${row}`,
  },
  shortIssue: (issue) => (issue.kind === 'char-not-in-alphabet' ? `"${issue.ch}" has no glyph` : `missing "${issue.key}"`),
  issue: (issue) => (
    issue.kind === 'char-not-in-alphabet'
      ? `"${issue.ch}" is not in this set's alphabet`
      : `no name called "${issue.key}"`
  ),
  facts: FACT_WORDS,
};

export { ENTRY_WORDS };
