/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import { SAVE_BLOCK_BASE, SRM_EVENT_LEDGER, SRM_EVENT_LEDGER_COUNT } from '../../save-file/hook-save-bytes';
import { OW_EVENT_BASE, ROOM_FLAGS_BASE } from '../../save-file/progress-offsets';
import { nearNames } from '../near-names';
import { statusEntries } from './status-entries';
import { BITS_PER_BYTE, FAMILIES, OVERWORLD_FLAG_COUNT, PARAMETRIC, ROOM_COUNT } from './status.constants';
import type { StatusEntry, StatusLookup } from './status.type';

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
  const byId = events.find((event) => event.id.toLowerCase() === lowered);
  const named = byId ? [byId] : events.filter((event) => event.name.toLowerCase() === lowered);
  const [found] = named;
  if (found && named.length === 1) return { entry: eventEntry(found.bit, found.id) };
  if (named.length > 1) return { nearMatches: named.map((event) => `${event.label} (${event.name})`), ambiguous: true };
  return { nearMatches: nearNames(wanted, events.map((event) => `${event.label} (${event.name})`)) };
};

const indexedLookup = (family: string, wanted: string): StatusLookup => {
  const index = numberOf(wanted);
  const isRoom = family === 'room';
  const count = isRoom ? ROOM_COUNT : OVERWORLD_FLAG_COUNT;
  if (index === null || index >= count) return { nearMatches: [`${family}:<index> takes 0 to 0x${(count - 1).toString(16)}`] };
  return { entry: isRoom ? roomEntry(index) : overworldEntry(index) };
};

const resolveStatus = (wanted: string): StatusLookup => {
  const text = wanted.trim();
  const parametric = PARAMETRIC.exec(text);
  const family = parametric?.[1]?.toLowerCase();
  const rest = parametric?.[2]?.trim() ?? '';
  if (family === 'event') return eventLookup(rest);
  if (family) return indexedLookup(family, rest);
  const entry = statusEntries.find((candidate) => candidate.name === text.toLowerCase());
  if (entry) return { entry };
  return { nearMatches: nearNames(text, [...statusEntries.map((candidate) => candidate.name), ...FAMILIES]) };
};

export { resolveStatus };
