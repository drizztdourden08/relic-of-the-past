/* @layer packages @kind constants */
import { DROPS, ENEMY_MOVES, HARMS, MOST_COLOURS, MOST_HEALTH, MOST_SPEED, PERSON_HEIGHTS } from '@rotp/mods/reference';
import type { Sayers } from './said.type';

const PERSON_ADVICE: readonly (readonly [pattern: RegExp, write: string])[] = [
  [/^says, enemy$/, 'either "says": "<key of a line>" for a person or "enemy": { } for an enemy, and only one of them.'],
  [/^height /, `one of ${PERSON_HEIGHTS.join(', ')}`],
  [/^enemy\.moves /, `one of ${ENEMY_MOVES.join(', ')}`],
  [/^enemy\.harm /, `one of ${HARMS.join(', ')}`],
  [/^enemy\.drops /, `one of ${DROPS.join(', ')}`],
  [/^enemy\.speed /, `a whole number from 0 to ${MOST_SPEED}`],
  [/^enemy\.health /, `a whole number from 1 to ${MOST_HEALTH}`],
  [/^no field /, 'one of height, turns, frames, pace, says, enemy. Inside of enemy: moves, speed, health, harm, drops.'],
];

const isItem = (file: string): boolean => file.startsWith('items/');

const PERSON_SAYERS: Sayers<'bad-person' | 'person-line' | 'person-size' | 'person-colours'> = {
  'bad-person': ({ file, detail }) => (isItem(file)
    ? { wrong: `This item cannot be used: ${detail}`, write: '{ "says": "<key of a line>" } and no other field.' }
    : { wrong: `This person cannot be used: ${detail}`, write: PERSON_ADVICE.find(([pattern]) => pattern.test(detail))?.[1] ?? 'what "rotp-mod guide people" says about this field.' }),
  'person-line': ({ line }) => ({ wrong: `lines/en.json has no line "${line}".`, write: 'the line into lines/en.json, and "en" into "lines" of mod.json.' }),
  'person-size': ({ file, size }) => ({ wrong: `The picture is not a png file with ${size} pixels.`, write: isItem(file) ? `a png of ${size} pixels.` : `a png of ${size} pixels, or other values for "height", "turns" and "frames" beside it. It is 16 pixels wide for each frame, and as high as "height", times 4 with "turns".` }),
  'person-colours': ({ count }) => ({ wrong: `The picture has ${count} colours.`, write: `${MOST_COLOURS} colours at most. Clear pixels do not count. Save it without soft edges, because each shade is a colour.` }),
};

export { PERSON_SAYERS };
