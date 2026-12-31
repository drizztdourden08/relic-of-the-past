/* @layer packages @kind constants */
import { GAME_MEMORY_BYTES, MOST_MEMORY_BYTES, MOST_MOVES, MOST_NOTE_BYTES, MOST_TOLD, MOST_WAITING, MOST_WRITES, STEPS_PER_FRAME, STEPS_TO_LOAD } from '@rotp/mod-rules/reference';
import {
  HEAVY_STEPS, MOD_APP_LIMITS, MOD_LINES_BYTES, MOD_LIST_LIMITS, MOD_NET_LIMITS, MOD_SCRIPT_BYTES, MOD_TEXT_BYTES, MOD_TEXT_LIMITS, MOST_ITEMS, MOST_LETTERS, MOST_LINES, MOST_PAGES, MOST_PEOPLE, PICTURE_BYTES, RMOD_LIMITS, ROOM_FILE_BYTES, ROOM_LIMITS, ROOM_NUMBERS, ROOM_SPLIT,
} from '@rotp/mods/reference';
import { hexOf } from '../../reference/hex-of';

const MEGABYTE = 1024 * 1024;

const span = ({ first, last }: { first: number; last: number }): string => `${hexOf(first)} to ${hexOf(last)}`;

const mb = (bytes: number): string => `${bytes / MEGABYTE} MB`;

const LIMITS: ReadonlyMap<string, readonly [about: string, limit: string]> = new Map([
  ['steps', ['Rules: steps for one mod in one frame, all events together. A step is one turn of a loop or one call of a function', `${STEPS_PER_FRAME}`]],
  ['steps-warning', ['Rules: from here on the check warns', `${HEAVY_STEPS} steps`]],
  ['steps-load', ['Rules: steps while the script loads', `${STEPS_TO_LOAD}`]],
  ['box-memory', ['Rules: memory of the box', mb(MOST_MEMORY_BYTES)]],
  ['note', ['Rules: `memory` as JSON', `${MOST_NOTE_BYTES} bytes`]],
  ['writes', ['Rules: bytes written with `ram.write` in one call of an event', `${MOST_WRITES}`]],
  ['moves', ['Rules: `give`, `say`, `spawn`, `openDoor`, `enter` and `place` in one call of an event', `${MOST_MOVES} together`]],
  ['waiting', ['Rules: wishes of all mods that wait until the player is free', `${MOST_WAITING} wishes`]],
  ['told', ['Rules: `tell` in one call of an event', `${MOST_TOLD}`]],
  ['game-memory', ['Rules: the memory of the game', `${GAME_MEMORY_BYTES} bytes, places 0 to ${(GAME_MEMORY_BYTES - 1).toString()}`]],
  ['silent', ['app.js and pages: time without an answer before the mod is stopped, for example in an endless loop', `${MOD_APP_LIMITS.silentAfterMs / 1000} seconds`]],
  ['store', ['`app.store`: all values together, for each profile', mb(MOD_APP_LIMITS.storeBytes)]],
  ['notice', ['`app.notify`', `one every ${MOD_APP_LIMITS.noticeEveryMs / 1000} seconds, ${MOD_APP_LIMITS.noticeLetters} letters`]],
  ['net-at-once', ['`app.net.fetch`: requests at once', `${MOD_NET_LIMITS.atOnce}`]],
  ['net-out', ['`app.net.fetch`: body of a request', mb(MOD_NET_LIMITS.requestBytes)]],
  ['net-back', ['`app.net.fetch`: body of an answer', mb(MOD_NET_LIMITS.responseBytes)]],
  ['net-time', ['`app.net.fetch`: time for one request', `${MOD_NET_LIMITS.answerMs / 1000} seconds`]],
  ['net-redirects', ['`app.net.fetch`: redirects', `${MOD_NET_LIMITS.redirects}, only to hosts you asked for`]],
  ['packed', ['The .rmod file', mb(RMOD_LIMITS.bytes)]],
  ['unpacked', ['All its files unpacked', mb(RMOD_LIMITS.unpackedBytes)]],
  ['files', ['Number of files', `${RMOD_LIMITS.files}`]],
  ['script', ['One script', mb(MOD_SCRIPT_BYTES)]],
  ['text-file', ['A file of texts, a HUD piece', `${MOD_TEXT_BYTES / 1024} KB`]],
  ['picture', ['The picture of the mod', mb(PICTURE_BYTES)]],
  ['lines-file', ['A file of lines', `${MOD_LINES_BYTES / 1024} KB, ${MOST_LINES} lines`]],
  ['line', ['One line', `${MOST_PAGES} pages, ${MOST_LETTERS} letters together`]],
  ['room-file', ['A file of a room', `${ROOM_FILE_BYTES / 1024} KB`]],
  ['room-parts', ['In one room', `${ROOM_LIMITS.objects} objects, ${ROOM_LIMITS.chests} chests and ${ROOM_LIMITS.people} people, together with those the room has already`]],
  ['new-rooms', ['New rooms of all mods of a profile together', `${ROOM_NUMBERS.count}`]],
  ['room-numbers', ['The numbers of new rooms', `${span(ROOM_SPLIT.mods.rooms)}. ${hexOf(ROOM_SPLIT.beeShop.room)} belongs to a shop the app can add`]],
  ['new-entrances', ['The entrances of new rooms', `${span(ROOM_SPLIT.mods.entrances)} without ${hexOf(ROOM_SPLIT.beeShop.entrance)}, which belongs to the same shop`]],
  ['people', ['People and enemies of all mods of a profile together', `${MOST_PEOPLE}`]],
  ['items', ['Items of all mods of a profile together', `${MOST_ITEMS}`]],
  ['short', ['Names, labels and reasons', `${MOD_TEXT_LIMITS.short} letters`]],
  ...Object.entries(MOD_LIST_LIMITS).map(([name, most]): [string, [string, string]] => [`list-${name}`, [`Entries in \`${name}\` of mod.json`, `${most}`]]),
]);

export { LIMITS };
