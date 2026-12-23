/* @layer bridge-wasm @kind logic */
import { all, gameScreenIdOf } from '@rotp/game-data';
import type { ScreenRecord } from '@rotp/game-data';
import { SPECIAL_ROOMS, SPECIAL_ROOM_OF_SCREEN, SPECIAL_SCREEN_MIN } from './dev-tools.constants';
import type { ScreenLookup, ScreenTarget } from './dev-tools.type';
import { nearNames } from './near-names';

const RAW_FORM = /^(overworld|room):(0x[0-9a-f]+|\d+)(?::(\d+))?$/i;

const labelOf = (screen: ScreenRecord): string => `${screen.id}: ${screen.name}`;

const overworldTarget = (index: number, screenId: string | null): ScreenTarget | null => {
  if (index >= 0 && index < SPECIAL_SCREEN_MIN) return { kind: 'overworld', screen: index, screenId };
  if (SPECIAL_ROOMS.includes(index)) return { kind: 'overworld', screen: index, screenId };
  const room = SPECIAL_ROOM_OF_SCREEN[index];
  return room === undefined ? null : { kind: 'overworld', screen: room, screenId };
};

const targetOfRecord = (screen: ScreenRecord): ScreenTarget | null => {
  const gameId = gameScreenIdOf(screen);
  if (!gameId) return null;
  if (gameId.kind === 'overworld') return overworldTarget(gameId.screen, screen.id);
  return { kind: 'room', room: gameId.room, entrance: screen.gameId.entranceId ?? null, screenId: screen.id };
};

const targetOfRawForm = (text: string): ScreenTarget | null => {
  const match = RAW_FORM.exec(text);
  if (!match) return null;
  const index = Number(match[2]);
  if (match[1]?.toLowerCase() === 'overworld') return overworldTarget(index, null);
  return { kind: 'room', room: index, entrance: match[3] === undefined ? null : Number(match[3]), screenId: null };
};

/**
 * Turns what a tester wrote into a teleport target. Accepted: a screen record id, a screen
 * name (any letter case), `overworld:<index>` (0x00-0x7f, or the exit room of a special
 * area: 0x180, 0x181, 0x182, 0x189) and `room:<index>` with an optional `:<entrance>`.
 * A name that matches several records, or none, answers with the near matches to pick from.
 */
const resolveScreen = (wanted: string): ScreenLookup => {
  const text = wanted.trim();
  const raw = targetOfRawForm(text);
  if (raw) return { target: raw };
  const screens = all('screen');
  const lowered = text.toLowerCase();
  const byId = screens.find((screen) => screen.id.toLowerCase() === lowered);
  const named = byId ? [byId] : screens.filter((screen) => screen.name.toLowerCase() === lowered);
  const target = named.length === 1 && named[0] ? targetOfRecord(named[0]) : null;
  if (target) return { target };
  if (named.length > 1) return { nearMatches: named.map(labelOf) };
  return { nearMatches: nearNames(text, screens.map(labelOf)) };
};

export { resolveScreen };
