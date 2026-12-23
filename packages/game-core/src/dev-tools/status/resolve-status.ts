/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import { SAVE_BLOCK_BASE, SRM_EVENT_LEDGER, SRM_EVENT_LEDGER_COUNT } from '../../save-file/hook-save-bytes';
import { OW_EVENT_BASE, ROOM_FLAGS_BASE } from '../../save-file/progress-offsets';
import { nearNames } from '../near-names';
import { STATUS_ENTRIES } from './status-entries';
import type { StatusEntry, StatusLookup } from './status.type';

const ROOM_COUNT = 0x128;
const OVERWORLD_FLAG_COUNT = 0x82;
const BITS_PER_BYTE = 8;
const PARAMETRIC = /^(room|overworld|event):(.+)$/i;
const FAMILIES = ['room:<index>', 'overworld:<index>', 'event:<check id, check name or bit>'];

const numberOf = (text: string): number | null => (/^(0x[0-9a-f]+|\d+)$/i.test(text) ? Number(text) : null);

const roomEntry = (room: number): StatusEntry => ({
  name: `room:0x${room.toString(16)}`,
  offset: ROOM_FLAGS_BASE + room * 2,
  width: 2,
  about: 'room flags word: quadrants visited in the low bits, chests from 0x0010, boss and key bits above',
});

const overworldEntry = (screen: number): StatusEntry => ({
  name: `overworld:0x${screen.toString(16)}`,
  offset: OW_EVENT_BASE + screen,
  width: 1,
  about: 'overworld screen flags: 0x20 overlay event done, 0x40 item taken, 0x02 secret opened',
});

const eventEntry = (bit: number, label: string): StatusEntry => ({
  name: `event:${label}`,
  offset: SRM_EVENT_LEDGER - SAVE_BLOCK_BASE + Math.floor(bit / BITS_PER_BYTE),
  width: 1,
  mask: 1 << (bit % BITS_PER_BYTE),
  about: `story-event ledger bit ${bit}: 1 when the event happened`,
});

const eventChecks = (): { label: string; bit: number; id: string; name: string }[] =>
  all('check').flatMap((check) => {
    const bit = check.gameId.eventBit;
    return bit === undefined ? [] : [{ label: `event:${check.id}`, bit, id: check.id, name: check.name }];
  });

const eventLookup = (wanted: string): StatusLookup => {
  const bit = numberOf(wanted);
  if (bit !== null) {
    return bit < SRM_EVENT_LEDGER_COUNT * BITS_PER_BYTE
      ? { entry: eventEntry(bit, String(bit)) }
      : { nearMatches: [`event bits run from 0 to ${SRM_EVENT_LEDGER_COUNT * BITS_PER_BYTE - 1}`] };
  }
  const lowered = wanted.toLowerCase();
  const events = eventChecks();
  const found = events.find((event) => event.id.toLowerCase() === lowered || event.name.toLowerCase() === lowered);
  if (found) return { entry: eventEntry(found.bit, found.id) };
  return { nearMatches: nearNames(wanted, events.map((event) => `${event.label} (${event.name})`)) };
};

const indexedLookup = (family: string, wanted: string): StatusLookup => {
  const index = numberOf(wanted);
  const isRoom = family === 'room';
  const count = isRoom ? ROOM_COUNT : OVERWORLD_FLAG_COUNT;
  if (index === null || index >= count) return { nearMatches: [`${family}:<index> takes 0 to 0x${(count - 1).toString(16)}`] };
  return { entry: isRoom ? roomEntry(index) : overworldEntry(index) };
};

/**
 * Finds a status by name: a fixed name of the table, `room:<index>` for a room's flags,
 * `overworld:<index>` for an overworld screen's flags, or `event:<check>` for a bit of the
 * story-event ledger. An unknown name answers with the names closest to it.
 */
const resolveStatus = (wanted: string): StatusLookup => {
  const text = wanted.trim();
  const parametric = PARAMETRIC.exec(text);
  const family = parametric?.[1]?.toLowerCase();
  const rest = parametric?.[2]?.trim() ?? '';
  if (family === 'event') return eventLookup(rest);
  if (family) return indexedLookup(family, rest);
  const entry = STATUS_ENTRIES.find((candidate) => candidate.name === text.toLowerCase());
  if (entry) return { entry };
  return { nearMatches: nearNames(text, [...STATUS_ENTRIES.map((candidate) => candidate.name), ...FAMILIES]) };
};

export { resolveStatus };
