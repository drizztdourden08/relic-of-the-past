/* @layer packages @kind constants */
import { GAME_MEMORY_BYTES, MOST_MEMORY_BYTES, MOST_MOVES, MOST_NOTE_BYTES, MOST_TOLD, MOST_WRITES, STEPS_PER_FRAME, STEPS_TO_LOAD } from '@rotp/mod-rules/reference';
import {
  HEAVY_STEPS, MOD_APP_LIMITS, MOD_LIST_LIMITS, MOD_NET_LIMITS, MOD_SCRIPT_BYTES, MOD_TEXT_BYTES, MOD_TEXT_LIMITS, PICTURE_BYTES, RMOD_LIMITS,
} from '@rotp/mods/reference';

const MEGABYTE = 1024 * 1024;

const mb = (bytes: number): string => `${bytes / MEGABYTE} MB`;

const LIMITS: ReadonlyMap<string, readonly [about: string, limit: string]> = new Map([
  ['steps', ['Rules: steps for one mod in one frame, all events together. A step is one turn of a loop or one call of a function', `${STEPS_PER_FRAME}`]],
  ['steps-warning', ['Rules: from here on the check warns', `${HEAVY_STEPS} steps`]],
  ['steps-load', ['Rules: steps while the script loads', `${STEPS_TO_LOAD}`]],
  ['box-memory', ['Rules: memory of the box', mb(MOST_MEMORY_BYTES)]],
  ['note', ['Rules: `memory` as JSON', `${MOST_NOTE_BYTES} bytes`]],
  ['writes', ['Rules: bytes written with `ram.write` in one call of an event', `${MOST_WRITES}`]],
  ['moves', ['Rules: `give`, `say`, `spawn` and `openDoor` in one call of an event', `${MOST_MOVES} together`]],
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
  ['short', ['Names, labels and reasons', `${MOD_TEXT_LIMITS.short} letters`]],
  ...Object.entries(MOD_LIST_LIMITS).map(([name, most]): [string, [string, string]] => [`list-${name}`, [`Entries in \`${name}\` of mod.json`, `${most}`]]),
]);

export { LIMITS };
