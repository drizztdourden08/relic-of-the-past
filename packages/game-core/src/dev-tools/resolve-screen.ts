/* @layer bridge-wasm @kind logic */
import { all, gameScreenIdOf, screenForGameId } from '@rotp/game-data';
import type { ScreenRecord } from '@rotp/game-data';
import { RAW_FORM } from './dev-tools.constants';
import type { ScreenLookup, ScreenTarget, WorldName } from './dev-tools.type';
import { nearNames } from './near-names';
import { overworldRecord } from './overworld-record';
import { DARK_WORLD_BIT, LIGHT_SCREEN_MASK, SPECIAL_SCREEN_MIN } from './overworld-screens.constants';
import { screenNeighbours } from './screen-neighbours';
import { specialAreaOf } from './special-area-of';

const RAW_RANGE = 'is out of range: overworld:<index> is 0x00 to 0x7f, 0x80 to 0x82, 0x88 to 0x8a, or a special area by its '
  + 'room (0x180, 0x181, 0x182, 0x189)';

const labelOf = (screen: ScreenRecord): string => `${screen.id}: ${screen.name}`;

const inWorld = (index: number, world: WorldName | undefined): number => {
  if (world === undefined) return index;
  return world === 'dark' ? index | DARK_WORLD_BIT : index & LIGHT_SCREEN_MASK;
};

const overworldTarget = (index: number, exact: boolean): ScreenTarget | null => {
  const record = overworldRecord(index);
  const names = { screenId: record?.id ?? null, screenName: record?.name ?? null };
  if (index < SPECIAL_SCREEN_MIN) return { kind: 'overworld', screen: index, quarter: index, ...names };
  const area = specialAreaOf(index);
  if (!area) return null;
  const isExact = exact && index !== area.room && area.screens.length > 1;
  return { kind: 'overworld', screen: area.room, quarter: isExact ? index : area.quarter, ...names };
};

const worldTarget = (index: number, world: WorldName | undefined, exact: boolean): ScreenLookup => {
  if (index >= SPECIAL_SCREEN_MIN && world === 'dark') {
    return { nearMatches: [], error: `overworld:${index} is a special area of the light world: leave world out` };
  }
  const target = overworldTarget(index < SPECIAL_SCREEN_MIN ? inWorld(index, world) : index, exact);
  return target ? { target } : { nearMatches: [], error: `overworld:${index} ${RAW_RANGE}` };
};

const targetOfRecord = (screen: ScreenRecord, world: WorldName | undefined): ScreenLookup | null => {
  const gameId = gameScreenIdOf(screen);
  if (!gameId) return null;
  if (gameId.kind === 'overworld') return worldTarget(gameId.screen, world, false);
  const entrance = screen.gameId.entranceId ?? null;
  return { target: { kind: 'room', room: gameId.room, entrance, screenId: screen.id, screenName: screen.name } };
};

const targetOfRawForm = (text: string, world: WorldName | undefined): ScreenLookup | null => {
  const match = RAW_FORM.exec(text);
  if (!match) return null;
  const index = Number(match[2]);
  if (match[1]?.toLowerCase() === 'overworld') return worldTarget(index, world, true);
  const record = screenForGameId({ kind: 'room', room: index });
  const entrance = match[3] === undefined ? null : Number(match[3]);
  return {
    target: { kind: 'room', room: index, entrance, screenId: record?.id ?? null, screenName: record?.name ?? null },
  };
};

const regionLookup = (region: ScreenRecord, screens: readonly ScreenRecord[]): ScreenLookup => {
  const beside = new Set(screenNeighbours().get(region.id) ?? []);
  return {
    nearMatches: screens.filter((screen) => beside.has(screen.id) && gameScreenIdOf(screen)).map(labelOf),
    error: `${labelOf(region)} is a region of the dataset, not a screen of the game: name the real screen, such as one of the `
      + 'near matches it connects to, or overworld:<index>',
  };
};

const isInWorld = (screen: ScreenRecord, world: WorldName | undefined): boolean => {
  const gameId = gameScreenIdOf(screen);
  if (world === undefined || gameId?.kind !== 'overworld') return true;
  return (gameId.screen & DARK_WORLD_BIT) === (world === 'dark' ? DARK_WORLD_BIT : 0);
};

const resolveScreen = (wanted: string, world?: WorldName): ScreenLookup => {
  const text = wanted.trim();
  const raw = targetOfRawForm(text, world);
  if (raw) return raw;
  const screens = all('screen');
  const lowered = text.toLowerCase();
  const byId = screens.find((screen) => screen.id.toLowerCase() === lowered);
  const named = byId ? [byId] : screens.filter((screen) => screen.name.toLowerCase() === lowered && isInWorld(screen, world));
  const real = named.filter((screen) => gameScreenIdOf(screen) !== null);
  if (real.length > 1) {
    return { nearMatches: real.map(labelOf), error: `${real.length} screens are named '${text}': pass one of the ids, or world light or dark` };
  }
  const only = real[0] ?? named[0];
  if (only) return targetOfRecord(only, world) ?? regionLookup(only, screens);
  return { nearMatches: nearNames(text, screens.filter((screen) => gameScreenIdOf(screen) !== null).map(labelOf)) };
};

export { resolveScreen };
