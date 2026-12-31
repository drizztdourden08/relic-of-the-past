/* @layer packages @kind constants */
import { MOST_LETTERS, MOST_LINES, MOST_PAGES, ROOM_LIMITS } from '@rotp/mods/reference';
import type { Sayers } from './said.type';

const LINE_ADVICE = `"key": "words", or "key": ["first page", "second page"]. Keys of small letters, digits and "-". ${MOST_PAGES} pages, ${MOST_LETTERS} letters in a line and ${MOST_LINES} lines are the limit. Every key has to stand in lines/en.json too.`;
const ROOM_ADVICE: readonly (readonly [pattern: RegExp, write: string])[] = [
  [/^like, changes$/, 'either "like" for a new room or "changes" for a room of the game, and only one of them.'],
  [/^changes, door$/, '"door" only beside "like". A room with "changes" keeps the doors it has.'],
  [/^no field /, 'one of like, changes, door, people, chests, objects, without, bare, dark. People have type or person, at, below. Chests have at, item, big. Objects have object, at, size, layer.'],
  [/\.item /, `an item from 0 to ${ROOM_LIMITS.item}, such as 54 or "0x36", or a name under "items" of mod.json.`],
  [/\.at\b|^without/, `"at": [across, down] with whole numbers from 0 to ${ROOM_LIMITS.lastTile}.`],
  [/\.type /, 'a type from "rotp-mod list sprites", such as "0x35".'],
  [/^door /, `a door from "rotp-mod list doors", 0 to ${ROOM_LIMITS.outsideDoor}.`],
  [/^chests \D/, 'a name under "items" of mod.json, or the number of an item of the game.'],
  [/^people \D/, 'a name under "people" of mod.json, or "type" for a sprite of the game.'],
  [/^people /, 'even numbers in "at" of a person, such as [40, 50].'],
];

const ROOM_SAYERS: Sayers<'bad-lines' | 'letters' | 'letters-japanese' | 'bad-room' | 'room-like' | 'room-object' | 'room-outside' | 'room-person' | 'line-unused' | 'off-floor'> = {
  'off-floor': ({ detail }) => ({ wrong: `The place [${detail}] lies outside of the floor the player can walk on.`, write: 'a place inside of the floor that "rotp-mod list rooms" prints for this room, best one of its roomy places.' }),
  'line-unused': ({ detail }) => ({ wrong: `Nothing names the line "${detail}", so it is never said.`, write: `its key in rules.js, such as game.say('${detail}'), or as "says" of a person or an item. Look for the same key written otherwise. Or take the line out.` }),
  'bad-lines': ({ file, detail }) => ({ wrong: `${file}: this line cannot be used: ${detail}`, write: LINE_ADVICE }),
  letters: ({ line, letters }) => ({ wrong: `The text box cannot draw ${letters} in the line "${line}".`, write: 'other letters. Line breaks, emoji and drawn symbols do not work.' }),
  'letters-japanese': ({ line, letters }) => ({ wrong: `Without lines/ja.json the Japanese text box shows the English line "${line}", and it cannot draw ${letters}.`, write: `the line "${line}" without ${letters}, or a file lines/ja.json with it and "ja" in "lines" of mod.json.` }),
  'bad-room': ({ detail }) => ({ wrong: `This room cannot be used: ${detail}`, write: ROOM_ADVICE.find(([pattern]) => pattern.test(detail))?.[1] ?? 'what "rotp-mod guide rooms" says about this field.' }),
  'room-like': ({ room }) => ({ wrong: `No new room can begin from the room ${room}.`, write: 'a room from "rotp-mod list rooms".' }),
  'room-object': ({ object }) => ({ wrong: `The object ${object} cannot be placed.`, write: 'an object from "rotp-mod list objects".' }),
  'room-outside': ({ object, at }) => ({ wrong: `The object ${object} at [${at}] reaches out of the room.`, write: 'another place or a smaller "size". Every tile has to lie between 0 and 63.' }),
  'room-person': ({ type }) => ({ wrong: `The type ${type} does not work in this room, only in the scene or the shop it was made for.`, write: 'another type from "rotp-mod list sprites". "rotp-mod guide rooms" names three good ones.' }),
};

export { ROOM_SAYERS };
