/* @layer bridge-wasm @kind logic */
import { devTeleport } from './dev-teleport';
import { HITBOX_TOP_PX, TELEPORT_CODE, TELEPORT_FLAG, TILE_PX } from './dev-tools.constants';
import type {
  DevCore, Point, ScreenTarget, TeleportOutcome, TeleportReport, TeleportRequest,
} from './dev-tools.type';
import { pickEntrance } from './pick-entrance';
import { resolveScreen } from './resolve-screen';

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
  return unit === 'tile' ? { x: x * TILE_PX, y: y * TILE_PX - HITBOX_TOP_PX } : { x, y };
};

const errorOf = (report: TeleportReport): string | undefined => {
  if (report.ok) return undefined;
  if (report.code !== TELEPORT_CODE.invalidPosition) return report.advice;
  const where = report.suggestion
    ? `the nearest valid position is x ${report.suggestion.x}, y ${report.suggestion.y} px`
    : 'no valid position was found near it';
  return `Link cannot stand there (${report.reason ?? 'blocked'}): ${where}; pass that position, or pass force to place him anyway`;
};

const outcomeOf = (target: ScreenTarget, report: TeleportReport): TeleportOutcome =>
  ({ ok: report.ok, error: errorOf(report), target, report });

const entranceFor = (core: DevCore, target: Extract<ScreenTarget, { kind: 'room' }>, reload: boolean): number | null => {
  const here = devTeleport.playState(core);
  if (here.ok && here.indoors && here.index === target.room && !reload) return 0;
  return target.entrance ?? pickEntrance(core, target.room, target.screenId);
};

/**
 * Teleports Link to a screen, by record id, name or raw index (see resolveScreen), through
 * the game's own loaders. `x` and `y` are pixels from the area's top-left corner, or 8 px
 * tiles with `unit: 'tile'` (the tile under the top-left corner of Link's 16 px box);
 * without them Link keeps the loader's arrival spot. The outcome carries the report of
 * where he ended up, so one call tells whether it worked and what to do when it did not.
 */
const teleportTo = (core: DevCore, request: TeleportRequest): TeleportOutcome => {
  const lookup = resolveScreen(request.screen);
  if ('nearMatches' in lookup) {
    return {
      ok: false,
      error: `no screen matches '${request.screen}': pass a screen record id, one of the near matches, overworld:<index> or room:<index>`,
      nearMatches: lookup.nearMatches,
    };
  }
  const { target } = lookup;
  const at = pointOf(request);
  if (at === undefined) return { ok: false, error: 'pass both x and y, or neither', target };
  const flags = flagsOf(request);
  if (request.waitFrames) devTeleport.wait(core, request.waitFrames);
  if (target.kind === 'overworld') {
    return outcomeOf(target, devTeleport.toOverworld(core, target.screen, at, request.facing, flags));
  }
  const entrance = entranceFor(core, target, request.reload === true);
  if (entrance === null) {
    return {
      ok: false,
      error: `no entrance was found for room ${target.room}: name one as room:<index>:<entrance>`,
      target,
    };
  }
  return outcomeOf(target, devTeleport.toRoom(core, target.room, entrance, at, request.facing, flags));
};

export { teleportTo };
