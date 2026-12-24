/* @layer bridge-wasm @kind logic */
import { devTeleport } from './dev-teleport';
import { HITBOX_TOP_PX, TELEPORT_CODE, TELEPORT_FLAG, TILE_PX } from './dev-tools.constants';
import type {
  DevCore, Point, RoomTarget, TeleportOutcome, TeleportReport, TeleportRequest,
} from './dev-tools.type';
import { pickEntrance } from './pick-entrance';
import { placeOverworld } from './place-overworld';
import { refusalText } from './refusal-text';
import { resolveScreen } from './resolve-screen';
import { roomCorner } from './room-corner';
import { screenRefusal } from './screen-refusal';

const flagsOf = ({ force, reload, layer, world }: TeleportRequest): number =>
  (force ? TELEPORT_FLAG.force : 0)
  | (reload ? TELEPORT_FLAG.reload : 0)
  | (layer === 'upper' ? TELEPORT_FLAG.layerUpper : 0)
  | (layer === 'lower' ? TELEPORT_FLAG.layerLower : 0)
  | (world === 'light' ? TELEPORT_FLAG.worldLight : 0)
  | (world === 'dark' ? TELEPORT_FLAG.worldDark : 0);

const pointOf = ({ x, y, unit }: TeleportRequest): Point | null | undefined => {
  if (x === undefined && y === undefined) return null;
  if (x === undefined || y === undefined) return undefined;
  return unit === 'tile' ? { x: x * TILE_PX, y: Math.max(0, y * TILE_PX - HITBOX_TOP_PX) } : { x, y };
};

const roomErrorOf = (report: TeleportReport): string | undefined => {
  if (report.ok) return undefined;
  if (report.code !== TELEPORT_CODE.invalidPosition) return report.advice;
  const { suggestion, areaOrigin } = report;
  const where = suggestion
    ? refusalText.nearest(suggestion, { x: suggestion.x + areaOrigin.x, y: suggestion.y + areaOrigin.y })
    : refusalText.noSpot;
  return refusalText.blocked(report.reason, where);
};

const entranceFor = (core: DevCore, target: RoomTarget, reload: boolean): number | null => {
  const here = devTeleport.playState(core);
  if (here.ok && here.indoors && here.index === target.room && !reload) return 0;
  return target.entrance ?? pickEntrance(core, target.room, target.screenId);
};

const placeInRoom = (core: DevCore, target: RoomTarget, request: TeleportRequest, wanted: Point | null): TeleportOutcome => {
  const corner = request.unit === 'world' ? roomCorner(target.room) : { x: 0, y: 0 };
  const at = wanted && { x: wanted.x - corner.x, y: wanted.y - corner.y };
  if (at && (at.x < 0 || at.y < 0)) return { ok: false, error: refusalText.outside, target };
  const entrance = entranceFor(core, target, request.reload === true);
  if (entrance === null) {
    return {
      ok: false,
      error: `no entrance was found for room ${target.room}: name one as room:<index>:<entrance>`,
      target,
    };
  }
  const report = devTeleport.toRoom(
    core, { room: target.room, entrance }, { at, facing: request.facing, flags: flagsOf(request) },
  );
  return { ok: report.ok, error: roomErrorOf(report), target, report };
};

const goToScreen = (core: DevCore, request: TeleportRequest): TeleportOutcome => {
  const lookup = resolveScreen(request.screen, request.world);
  if ('nearMatches' in lookup) {
    return {
      ok: false,
      error: lookup.error
        ?? `no single screen matches '${request.screen}': pass a screen record id, one of the near matches, overworld:<index> or room:<index>`,
      nearMatches: lookup.nearMatches,
    };
  }
  const { target } = lookup;
  const at = pointOf(request);
  if (at === undefined) return { ok: false, error: 'pass both x and y, or neither', target };
  const inWorld = request.unit === 'world';
  const refusal = target.kind === 'overworld' ? screenRefusal({ target, at, inWorld }) : null;
  if (refusal !== null) return { ok: false, error: refusal, target };
  return target.kind === 'room'
    ? placeInRoom(core, target, request, at)
    : placeOverworld(core, { target, at, inWorld, facing: request.facing, flags: flagsOf(request) });
};

export { goToScreen };
