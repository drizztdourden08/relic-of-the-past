/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { ActorRecord, CheckRecord, ScreenRecord } from '@rotp/game-data';
import { TILE_PX } from './dev-tools.constants';
import type { FrontRequest, FrontSubject, Named, Point } from './dev-tools.type';
import { nearNames } from './near-names';

const labelOf = ({ id, name }: Named): string => (name ? `${id}: ${name}` : id);

const pick = <T extends Named>(records: readonly T[], wanted: string): T | readonly string[] => {
  const lowered = wanted.trim().toLowerCase();
  const byId = records.find((record) => record.id.toLowerCase() === lowered);
  if (byId) return byId;
  const named = records.filter((record) => record.name?.toLowerCase() === lowered);
  if (named.length === 1 && named[0]) return named[0];
  return named.length > 1 ? named.map(labelOf) : nearNames(wanted, records.map(labelOf));
};

const isList = <T>(picked: T | readonly string[]): picked is readonly string[] => Array.isArray(picked);

const holderOf = (holders: readonly ScreenRecord[], wantedScreen: string | undefined): ScreenRecord | undefined => {
  if (wantedScreen === undefined) return holders.length === 1 ? holders[0] : undefined;
  const lowered = wantedScreen.trim().toLowerCase();
  return holders.find((screen) => screen.id.toLowerCase() === lowered || screen.name.toLowerCase() === lowered);
};

const spawnOf = (holder: ScreenRecord | undefined, actorId: string): Point | null => {
  const tile = holder?.spawns?.find((spawn) => spawn.actorId === actorId)?.tile;
  return tile ? { x: tile.x * TILE_PX, y: tile.y * TILE_PX } : null;
};

const actorSubject = (actor: ActorRecord, wantedScreen: string | undefined): FrontSubject => {
  const { spriteType } = actor.gameId;
  if (spriteType === undefined) {
    return { error: `${labelOf(actor)} is not a sprite, so it has no place to stand by: teleport with x and y` };
  }
  const holders = all('screen').filter((screen) => screen.spawns?.some((spawn) => spawn.actorId === actor.id));
  const holder = holderOf(holders, wantedScreen);
  const screen = wantedScreen ?? holder?.id;
  if (!screen) {
    return {
      error: `${labelOf(actor)} is on ${holders.length} screens: pass screen with one of the near matches`,
      nearMatches: holders.map(labelOf),
    };
  }
  return { screen, spriteType, chestIndex: null, spawn: spawnOf(holder, actor.id), label: labelOf(actor) };
};

const checkSubject = (check: CheckRecord, wantedScreen: string | undefined): FrontSubject => {
  const actor = check.actorId ? all('actor').find((record) => record.id === check.actorId) : undefined;
  if (actor) return actorSubject(actor, wantedScreen ?? check.screenId);
  const { chestIndex, roomId } = check.gameId;
  const screen = wantedScreen ?? check.screenId ?? (roomId === undefined ? undefined : `room:${roomId}`);
  if (chestIndex === undefined || !screen) {
    return { error: `${labelOf(check)} has no person or chest to stand in front of: teleport with x and y` };
  }
  return { screen, spriteType: null, chestIndex, spawn: null, label: labelOf(check) };
};

const resolveFrontSubject = ({ actor, check, screen }: FrontRequest): FrontSubject => {
  if (check !== undefined) {
    const picked = pick(all('check'), check);
    return isList(picked)
      ? { error: `no check matches '${check}': pass a check record id or one of the near matches`, nearMatches: picked }
      : checkSubject(picked, screen);
  }
  if (actor === undefined) return { error: 'pass actor or check: the person, object or chest to stand in front of' };
  const picked = pick(all('actor'), actor);
  return isList(picked)
    ? { error: `no actor matches '${actor}': pass an actor record id or one of the near matches`, nearMatches: picked }
    : actorSubject(picked, screen);
};

export { resolveFrontSubject };
