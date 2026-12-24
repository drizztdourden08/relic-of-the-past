/* @layer bridge-wasm @kind logic */
import { devTeleport } from './dev-teleport';
import { BELOW_SPAWN_PX, SPAWN_SETTLE_FRAMES, TELEPORT_CODE, TELEPORT_FLAG } from './dev-tools.constants';
import type { DevCore, FrontOutcome, FrontRequest, FrontSpot, FrontSubjectFound, Point, TeleportReport } from './dev-tools.type';
import { frontError } from './front-error';
import { goToScreen } from './go-to-screen';
import { readPlacedSprites } from './live-sprites/read-placed-sprites';
import { resolveFrontSubject } from './resolve-front-subject';
import { undoRefusal } from './undo-refusal';

const wakeSpawn = (core: DevCore, spawn: Point, { areaOrigin }: TeleportReport): void => {
  const beside = { x: spawn.x - areaOrigin.x, y: spawn.y - areaOrigin.y + BELOW_SPAWN_PX };
  const first = devTeleport.placeLink(core, beside);
  if (first.code === TELEPORT_CODE.invalidPosition && first.suggestion) devTeleport.placeLink(core, first.suggestion);
  devTeleport.runFrames(core, SPAWN_SETTLE_FRAMES);
};

const spriteSpot = (core: DevCore, { spriteType, spawn: recorded }: FrontSubjectFound, report: TeleportReport): FrontSpot | null => {
  if (spriteType === null) return null;
  const live = devTeleport.findSprite(core, spriteType);
  if (live >= 0) return devTeleport.frontOfSprite(core, live);
  const spawn = readPlacedSprites(core, report).find((sprite) => sprite.type === spriteType)?.world ?? recorded;
  if (!spawn) return null;
  wakeSpawn(core, spawn, report);
  const woken = devTeleport.findSprite(core, spriteType);
  return woken >= 0 ? devTeleport.frontOfSprite(core, woken) : null;
};

const placeError = (label: string, { reason, advice }: TeleportReport): string =>
  (reason === null ? advice : `Link could not be put in front of ${label} (${reason}): ${advice}`);

const standInFront = (core: DevCore, subject: FrontSubjectFound, reload: boolean | undefined): FrontOutcome => {
  const arrival = goToScreen(core, { screen: subject.screen, reload });
  if (!arrival.report?.ok) return arrival;
  const spot = subject.chestIndex === null
    ? spriteSpot(core, subject, arrival.report)
    : devTeleport.frontOfChest(core, subject.chestIndex);
  if (!spot) {
    return {
      ...arrival,
      ok: false,
      error: `${subject.label} is not alive on this screen now: check the story stage with rotp_status_get, or teleport with x and y`,
    };
  }
  if (!spot.at) {
    const error = frontError(subject.label, subject.chestIndex !== null, spot.report);
    return { ...arrival, ok: false, report: spot.report, error };
  }
  const layerFlag = spot.layer === 'lower' ? TELEPORT_FLAG.layerLower : TELEPORT_FLAG.layerUpper;
  const report = devTeleport.placeLink(core, spot.at, spot.facing, layerFlag | TELEPORT_FLAG.keepSprites);
  return { ok: report.ok, error: report.ok ? undefined : placeError(subject.label, report), target: arrival.target, report, anchor: spot.at };
};

const teleportInFront = (core: DevCore, request: FrontRequest): FrontOutcome => {
  const subject = resolveFrontSubject(request);
  if ('error' in subject) return { ok: false, error: subject.error, nearMatches: subject.nearMatches };
  return undoRefusal(core, () => standInFront(core, subject, request.reload), request.waitFrames);
};

export { teleportInFront };
