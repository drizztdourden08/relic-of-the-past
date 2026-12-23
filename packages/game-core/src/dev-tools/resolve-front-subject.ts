/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { ActorRecord, CheckRecord } from '@rotp/game-data';
import { TILE_PX } from './dev-tools.constants';
import type { FrontRequest, FrontSubject } from './dev-tools.type';
import { nearNames } from './near-names';

type Named = { id: string; name?: string };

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

const actorSubject = (actor: ActorRecord, wantedScreen: string | undefined): FrontSubject => {
  const { spriteType } = actor.gameId;
  if (spriteType === undefined) {
    return { error: `${labelOf(actor)} is not a sprite, so it has no place to stand by: teleport with x and y` };
  }
  const holders = all('screen').filter((screen) => screen.spawns?.some((spawn) => spawn.actorId === actor.id));
  const lowered = wantedScreen?.trim().toLowerCase();
  const holder = holders.find((screen) => screen.id.toLowerCase() === lowered || screen.name.toLowerCase() === lowered)
    ?? (wantedScreen === undefined && holders.length === 1 ? holders[0] : undefined);
  const screen = wantedScreen ?? holder?.id;
  if (!screen) {
    return {
      error: `${labelOf(actor)} is on ${holders.length} screens: pass screen with one of the near matches`,
      nearMatches: holders.map(labelOf),
    };
  }
  const tile = holder?.spawns?.find((spawn) => spawn.actorId === actor.id)?.tile;
  const spawn = tile ? { x: tile.x * TILE_PX, y: tile.y * TILE_PX } : null;
  return { screen, spriteType, chestIndex: null, spawn, label: labelOf(actor) };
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

/**
 * Finds what "in front of" points at: an actor (by record id or name) or a check (by
 * record id or name), and the screen that holds it. An actor gives its sprite type and,
 * when the screen record lists it, where it spawns; a chest check gives its order in the
 * room. A name that matches nothing, or several records, answers with the near matches.
 */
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
