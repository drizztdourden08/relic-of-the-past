/* @layer bridge-wasm @kind logic */
import { devTeleport } from './dev-teleport';
import { HITBOX_TOP_PX, TELEPORT_CODE } from './dev-tools.constants';
import type { DevCore, Point, TeleportOutcome, TeleportReport } from './dev-tools.type';
import type { LoadedAim, OverworldAim } from './overworld-place.type';
import { overworldScreenOf } from './overworld-screen-of';
import { SCREEN_PX } from './overworld-screens.constants';
import { refusalText } from './refusal-text';
import { screenCorner } from './screen-corner';
import { screenLabel } from './screen-label';
import { settleInQuarter } from './settle-in-quarter';

const worldPointOf = ({ target, at, inWorld, loaded }: LoadedAim): Point | null => {
  if (!at || inWorld) return at;
  const corner = target.quarter === null ? loaded.areaOrigin : screenCorner(target.quarter);
  return { x: corner.x + at.x, y: corner.y + at.y };
};

const screenRefusal = ({ target, at, inWorld, loaded }: LoadedAim, world: Point): string | null => {
  if (target.quarter === null || !at) return null;
  if (!inWorld) {
    const fits = at.x < SCREEN_PX && at.y < SCREEN_PX;
    return fits ? null : `x and y run from 0 to ${SCREEN_PX - 1} px on one screen: name the neighbour screen for a spot beyond it`;
  }
  const feet = { x: world.x, y: world.y + HITBOX_TOP_PX };
  const screens = [overworldScreenOf(world, loaded.index), overworldScreenOf(feet, loaded.index)];
  if (screens.includes(target.quarter)) return null;
  return `the world position is on ${screenLabel(overworldScreenOf(world, loaded.index))}, not on ${screenLabel(target.quarter)}`;
};

const suggestionText = ({ target, loaded }: LoadedAim, { suggestion }: TeleportReport): string => {
  if (!suggestion) return refusalText.noSpot;
  const world = { x: suggestion.x + loaded.areaOrigin.x, y: suggestion.y + loaded.areaOrigin.y };
  if (target.quarter === null) return refusalText.nearest(suggestion, world);
  const screen = overworldScreenOf(world, loaded.index);
  const corner = screenCorner(screen);
  const text = refusalText.nearest({ x: world.x - corner.x, y: world.y - corner.y }, world);
  return screen === target.quarter ? text : `${text}, on the neighbour ${screenLabel(screen)}`;
};

const placed = (aim: LoadedAim, world: Point): TeleportOutcome => {
  const { core, target, loaded, facing, flags } = aim;
  const refusal = screenRefusal(aim, world);
  if (refusal !== null) return { ok: false, error: refusal, target, report: loaded };
  const at = { x: world.x - loaded.areaOrigin.x, y: world.y - loaded.areaOrigin.y };
  if (at.x < 0 || at.y < 0) return { ok: false, error: refusalText.outside, target, report: loaded };
  const report = devTeleport.placeLink(core, at, facing, flags);
  if (report.ok) return { ok: true, target, report };
  const error = report.code === TELEPORT_CODE.invalidPosition
    ? refusalText.blocked(report.reason, suggestionText(aim, report))
    : report.advice;
  return { ok: false, error, target, report };
};

const settled = (aim: LoadedAim): TeleportOutcome => {
  const { target, loaded } = aim;
  if (target.quarter === null) return { ok: true, target, report: loaded };
  const report = settleInQuarter(aim, target.quarter);
  if (report) return { ok: true, target, report };
  return {
    ok: false,
    error: `no free spot was found on ${screenLabel(target.quarter)}; Link stands on another screen of the same area: pass x and y`,
    target,
    report: loaded,
  };
};

const placeOverworld = (core: DevCore, aim: OverworldAim): TeleportOutcome => {
  const { target, facing, flags } = aim;
  const loaded = devTeleport.toOverworld(core, target.screen, { at: null, facing, flags });
  if (!loaded.ok) return { ok: false, error: loaded.advice, target, report: loaded };
  const full = { ...aim, core, loaded };
  const world = worldPointOf(full);
  return world ? placed(full, world) : settled(full);
};

export { placeOverworld };
