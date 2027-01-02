/* @layer renderer-app @kind logic */
import { cameFrom, devGates, devMemory, readGameState, readLiveTiles, readWalkField, readWhirlpools } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import { screenIdForGameId } from '@rotp/game-data';
import { areaQuarters, movedExit, readHandArea } from '@rotp/navigation';
import type { ScreenQuarter } from './area/area.type';
import { areaView } from './area/area-view';
import { roomFacts } from './area/room-facts';
import { doorMovesNow } from './door-moves-now';
import { ENTRANCE_RAM, LARGE_AREA_PX, NO_FLOOD, NO_NAVIGATION_DATA, SPECIAL_AREAS_FROM } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { openReport } from './open-report';
import { outdoorView } from './outdoor-view';
import { quarterInArea } from './quarter-in-area';
import { screenKey } from './screen-key';
import { standProbe } from './stand-probe';

const quartersOf = (core: DevCore, report: TeleportReport, isLarge: boolean): ScreenQuarter[] => {
  const { own, others } = areaQuarters({ ...report, isLarge });
  const isSplit = others.length > 0;
  return [own, ...others].map((screenIndex) => {
    const inArea = isSplit ? quarterInArea(screenIndex, report.index) : { x: 0, y: 0 };
    return {
      screenIndex,
      origin: { x: report.areaOrigin.x + inArea.x, y: report.areaOrigin.y + inArea.y },
      tiles: readLiveTiles(core, { ...report, inArea }),
    };
  });
};

const readLiveScreen = (core: DevCore, spoilsDoors = false): LiveScreen => {
  const report = openReport(core);
  if (!devGates.navigationData(core)) throw new Error(NO_NAVIGATION_DATA);
  const isLarge = report.areaSize.width >= LARGE_AREA_PX;
  const field = readWalkField(core, isLarge);
  const tiled = quartersOf(core, report, isLarge);
  const home = tiled[0];
  if (!field || !home) throw new Error(NO_FLOOD);
  const { indoors, index, world } = report;
  const room = indoors && home.tiles ? roomFacts(core, home.tiles, home.origin) : null;
  const { screenId, screenName } = readGameState(core);
  const { start, ground, screens: asBuilt, obstacles, isBarred } = readHandArea({
    indoors,
    index,
    world,
    isLarge,
    entrance: devMemory.read(core, 'ram', ENTRANCE_RAM),
    cameFrom: cameFrom(core, !indoors && index >= SPECIAL_AREAS_FROM),
    here: { screenId, name: screenName },
    field,
    room,
    whirlpools: readWhirlpools(core),
    view: areaView(core, tiled, field.origin, indoors),
    outdoorsOf: (screenIndex) => outdoorView(core, report, tiled.find((quarter) => quarter.screenIndex === screenIndex)?.tiles),
  });
  const moves = doorMovesNow().map((move) => (spoilsDoors ? { ...move, isUnused: false } : move));
  const screens = asBuilt.map((built) => ({ ...built, exits: built.exits.map((exit) => movedExit(exit, { indoors, index }, moves)) }));
  const [screen] = screens;
  if (!screen) throw new Error(NO_FLOOD);
  const quarters = screens.map((quarter, at) => ({
    screenId: at === 0 ? screenId : screenIdForGameId({ kind: 'overworld', screen: quarter.screenIndex }),
    screen: quarter,
    tiles: tiled[at]?.tiles ?? null,
  }));
  return { report, key: screenKey(report), start, screen, quarters, ground, room, obstacles, isBarred, probe: standProbe(core, report.areaOrigin) };
};

export { readLiveScreen };
