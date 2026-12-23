/* @layer bridge-wasm @kind logic */
import { devTeleport } from './dev-teleport';
import { TELEPORT_CODE, TELEPORT_FLAG, TILE_PX } from './dev-tools.constants';
import type { DevCore, FrontOutcome, FrontRequest, FrontSpot, Point } from './dev-tools.type';
import { resolveFrontSubject } from './resolve-front-subject';
import { teleportTo } from './teleport-to';

const SPAWN_SETTLE_FRAMES = 2;
const BELOW_SPAWN_PX = 2 * TILE_PX;

/** Moves Link beside a recorded spawn so the game brings a far sprite of the area to life. */
const wakeSpawn = (core: DevCore, spawn: Point): void => {
  const beside = { x: spawn.x, y: spawn.y + BELOW_SPAWN_PX };
  const first = devTeleport.placeLink(core, beside);
  if (first.code === TELEPORT_CODE.invalidPosition && first.suggestion) devTeleport.placeLink(core, first.suggestion);
  devTeleport.runFrames(core, SPAWN_SETTLE_FRAMES);
};

const spriteSpot = (core: DevCore, spriteType: number, spawn: Point | null): FrontSpot | null => {
  const live = devTeleport.findSprite(core, spriteType);
  if (live >= 0) return devTeleport.frontOfSprite(core, live);
  if (!spawn) return null;
  wakeSpawn(core, spawn);
  const woken = devTeleport.findSprite(core, spriteType);
  return woken >= 0 ? devTeleport.frontOfSprite(core, woken) : null;
};

/**
 * Teleports Link to the screen of an actor or a check and stands him where a press of A
 * reaches it: touching a person on a free side and facing them, or under a chest facing
 * up. The spot and the facing come from the core, which runs the game's own contact test.
 * A sprite that is not alive on the screen (wrong story stage, already gone) is an error
 * that says so; the outcome still reports where Link is.
 */
const teleportInFront = (core: DevCore, request: FrontRequest): FrontOutcome => {
  const subject = resolveFrontSubject(request);
  if ('error' in subject) return { ok: false, error: subject.error, nearMatches: subject.nearMatches };
  const arrival = teleportTo(core, { screen: subject.screen, reload: request.reload, waitFrames: request.waitFrames });
  if (!arrival.ok) return arrival;
  const spot = subject.chestIndex === null
    ? spriteSpot(core, subject.spriteType ?? -1, subject.spawn)
    : devTeleport.frontOfChest(core, subject.chestIndex);
  if (!spot) {
    return {
      ...arrival,
      ok: false,
      error: `${subject.label} is not alive on this screen now: check the story stage with rotp_status_get, or teleport with x and y`,
    };
  }
  if (!spot.at) {
    return {
      ...arrival,
      ok: false,
      report: spot.report,
      error: `no free spot touches ${subject.label}: ${spot.report.advice}`,
    };
  }
  const layerFlag = spot.layer === 'lower' ? TELEPORT_FLAG.layerLower : TELEPORT_FLAG.layerUpper;
  const report = devTeleport.placeLink(core, spot.at, spot.facing, layerFlag | TELEPORT_FLAG.keepSprites);
  return { ok: report.ok, error: report.ok ? undefined : report.advice, target: arrival.target, report, anchor: spot.at };
};

export { teleportInFront };
