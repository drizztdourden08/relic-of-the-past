/* @layer packages @kind constants */
import { MOST_NOTE_BYTES, MOST_TOLD, MOST_WRITES, OWN_SWITCHES } from '@rotp/mod-rules/reference';
import type { RULE_CALL_NAMES } from '@rotp/mod-rules/reference';
import { hexOf } from '../hex-of';
import type { CallEntries } from './call-entry.type';

const RULE_CALLS: CallEntries<(typeof RULE_CALL_NAMES)[number]> = {
  'game.inPlay': { signature: 'readonly inPlay: boolean;', about: 'true while the player is in a room or outdoors and no load, menu or text box is open.' },
  'game.free': { signature: 'readonly free: boolean;', about: 'true while the player can act: in play, with nothing lifted over the head, no item shown, and no scene. A drawn sword does not matter. The moves `give`, `say`, `spawn`, `openDoor`, `enter` and `place` only work then.' },
  'game.indoors': { signature: 'readonly indoors: boolean;', about: 'true in a room, a cave or a house.' },
  'game.room': { signature: 'readonly room: number;', about: 'The number of the room, 0 to 0x127. 0x129 to 0x13f are the new rooms of mods, and which one is which differs between profiles: ask `isIn`. Good only while `indoors` is true.' },
  'game.area': { signature: 'readonly area: number;', about: 'The number of the outdoor area, 0 to 0x3f in the light world, 0x40 to 0x7f in the dark world. Good only while `indoors` is false.' },
  'game.x': { signature: 'readonly x: number;', about: 'Where the player stands from the left, in pixels of the world.' },
  'game.y': { signature: 'readonly y: number;', about: 'Where the player stands from the top, in pixels of the world.' },
  'game.health': { signature: 'readonly health: number;', about: 'Health in eighths of a heart: 8 is one heart.' },
  'game.maxHealth': { signature: 'readonly maxHealth: number;', about: 'The most health the player can have, in eighths of a heart. 24 at the start, 160 at most.' },
  'game.rupees': { signature: 'readonly rupees: number;', about: 'The rupees of the player.' },
  'game.heal': { signature: 'heal(amount: number): void;', about: 'Adds health in eighths of a heart, up to `maxHealth`. It is a write to memory, so it works at once and in every event.' },
  'game.give': { signature: 'give(item: number | string): void;', about: 'Gives an item with the usual scene. A number is one from the table of items, 0 to 0x4b. A text is the name of an item of your own from `items`, and a name that does not exist stops the mod.' },
  'game.say': { signature: 'say(line: string | number): void;', about: 'Opens the text box. A text is the key of a line of your own from `lines/en.json`. A key that does not exist stops the mod. A number is a line of the game, and a number without a line does nothing.' },
  'game.line': { signature: 'line(key: string): number;', about: 'The number of a line of your own, to put it in the place of a line of the game, see "Own lines in the text box". It differs between profiles, so do not keep it.' },
  'game.spawn': { signature: 'spawn(type: number, x: number, y: number): void;', about: 'Puts a sprite of this type at a place in pixels of the world. The things from the table of drops work too, and the player can pick them up. The game holds 16 sprites at once and drops the wish when all places are taken. It does not look for a wall, water or the edge of the picture at that place. The sprite stands on the floor of the player.' },
  'game.openDoor': { signature: 'openDoor(door: number): void;', about: 'Opens a door of the room for good. `door` is its place in the room, 0 to 15. Nothing happens outdoors or without such a door.' },
  'game.enter': { signature: 'enter(room: string): void;', about: 'Sends the player into a new room of your own. `room` is its name in `rooms`. He comes out again where he was outdoors. From inside a building he comes out at its door. A name that does not exist, or a room with `changes`, stops the mod.' },
  'game.place': { signature: 'place(person: string, x: number, y: number): void;', about: 'Puts a person or an enemy of your own at a place in pixels of the world. `person` is its name in `people`, and a name that does not exist stops the mod. For the rest it is like `spawn`.' },
  'game.nameOf': { signature: 'nameOf(person: number): string | undefined;', about: 'The name of the person with this number, as the event `talk` gives it. `undefined` for a person of another mod.' },
  'game.nameAt': { signature: 'nameAt(at: number): string | undefined;', about: 'The name of your person or enemy at this place among the 16 sprites, 0 to 15, as the event `killed` gives it. `undefined` for any other sprite and for an empty place.' },
  'game.remove': { signature: 'remove(person: string): void;', about: 'Takes every one of these people or enemies of your own out of the place, at once and without a trace. One that is just being defeated goes on fading. A name that does not exist stops the mod. It is a write to memory, so it works in every event.' },
  'game.itemOf': { signature: 'itemOf(item: number): string | undefined;', about: 'The name of the item with this number, as the events `found` and `item` give it. `undefined` for an item of another mod.' },
  'game.isIn': { signature: 'isIn(room: string): boolean;', about: 'true while the player is in this new room of your own, by whatever way he came in. The same names as for `enter`.' },
  'ram.read': { signature: 'read(at: number, bytes?: 1 | 2): number;', about: 'Reads one byte, or two with the low byte first. `at` goes from 0 to 0x1ffff. It sees what this rule wrote before.' },
  'ram.write': { signature: 'write(at: number, value: number, bytes?: 1 | 2): void;', about: `Writes one byte, or two with the low byte first. At most ${MOST_WRITES} bytes in one call of an event. The places ${hexOf(OWN_SWITCHES.first)} to ${hexOf(OWN_SWITCHES.last)} belong to the app and are refused.` },
  'ram.bytes': { signature: 'bytes(at: number, length: number): Uint8Array;', about: 'A copy of a piece of memory. A change of the copy changes nothing in the game.' },
  random: { signature: 'random(): number;', about: 'A number from 0 up to but not including 1. The number of the frame since the save began decides it, so it is the same on every computer. `Math.random` is the same function.' },
  tell: { signature: 'tell(name: string, value?: unknown): void;', about: `Sends plain data to \`app.rules.on(name)\` in \`app.js\`. At most ${MOST_TOLD} messages in one call of an event. A message that nobody listens to at that moment is lost.` },
  memory: { signature: 'readonly memory: Record<string, any>;', about: `Your own object. It is kept with every save and every save state, and it comes back with them. Plain data only, ${MOST_NOTE_BYTES} bytes as JSON at most. Change its fields, do not replace it.` },
  settings: { signature: 'readonly settings: Readonly<Record<string, string | number | boolean>>;', about: 'The values of `adds.settings` by key, always the newest ones.' },
};

export { RULE_CALLS };
