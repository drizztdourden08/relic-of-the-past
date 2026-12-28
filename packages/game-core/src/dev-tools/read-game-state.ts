/* @layer bridge-wasm @kind logic */
import { devMemory } from './dev-memory';
import { devTeleport } from './dev-teleport';
import {
  HITBOX_TOP_PX, MENU_MODULE, MESSAGE_INDEX_RAM, TELEPORT_CODE, TEXT_SUBMODULE, TILE_PX,
} from './dev-tools.constants';
import type { DevCore, DevGameState, TeleportReport } from './dev-tools.type';
import type { GamePlace } from './overworld-screens.type';
import { readBirdMap } from './read-bird-map';
import { readPlace } from './read-place';
import { screenCorner } from './screen-corner';
import { resolveStatus } from './status/resolve-status';
import { readStatus } from './status/read-status';

const isDialogueOpen = (report: TeleportReport): boolean =>
  report.code === TELEPORT_CODE.dialogOrMenu
  && (report.module !== MENU_MODULE || report.submodule === TEXT_SUBMODULE);

const statusOf = (core: DevCore, name: string): number => {
  const lookup = resolveStatus(name);
  return 'entry' in lookup ? readStatus(core, lookup.entry).value : 0;
};

const positionOf = ({ world, inArea }: TeleportReport, { gameId }: GamePlace): DevGameState['position'] => {
  const corner = gameId.kind === 'overworld' ? screenCorner(gameId.screen) : { x: world.x - inArea.x, y: world.y - inArea.y };
  const inScreen = { x: world.x - corner.x, y: world.y - corner.y };
  const tile = { x: Math.floor(inScreen.x / TILE_PX), y: Math.floor((inScreen.y + HITBOX_TOP_PX) / TILE_PX) };
  return { world, inArea, inScreen, tile };
};

const readGameState = (core: DevCore): DevGameState => {
  const report = devTeleport.playState(core);
  if (report.code === TELEPORT_CODE.gateClosed) throw new Error(report.advice);
  const place = readPlace(core, report);
  return {
    screenId: place.record?.id ?? null,
    screenName: place.record?.name ?? null,
    gameId: place.gameId,
    area: place.area,
    placeNote: place.note,
    position: positionOf(report, place),
    facing: report.facing,
    layer: report.layer,
    module: report.module,
    submodule: report.submodule,
    indoors: report.indoors,
    darkWorld: report.darkWorld,
    dialogueOpen: isDialogueOpen(report),
    birdMap: readBirdMap(core),
    messageIndex: devMemory.read(core, 'ram', MESSAGE_INDEX_RAM, 2),
    health: statusOf(core, 'health'),
    maxHealth: statusOf(core, 'max-health'),
    stage: statusOf(core, 'stage'),
    playState: { code: report.code, advice: report.advice },
  };
};

export { readGameState };
