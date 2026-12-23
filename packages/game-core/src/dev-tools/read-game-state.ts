/* @layer bridge-wasm @kind logic */
import { PALACE_NONE, screenForGameId } from '@rotp/game-data';
import type { GameScreenId } from '@rotp/game-data';
import { devMemory } from './dev-memory';
import { devTeleport } from './dev-teleport';
import {
  HITBOX_TOP_PX, MENU_MODULE, MESSAGE_INDEX_RAM, PALACE_INDEX_RAM, TELEPORT_CODE, TEXT_SUBMODULE, TILE_PX,
} from './dev-tools.constants';
import type { DevCore, DevGameState, TeleportReport } from './dev-tools.type';
import { resolveStatus } from './status/resolve-status';
import { readStatus } from './status/read-status';

const isDialogueOpen = (report: TeleportReport): boolean =>
  report.code === TELEPORT_CODE.dialogOrMenu
  && (report.module !== MENU_MODULE || report.submodule === TEXT_SUBMODULE);

const statusOf = (core: DevCore, name: string): number => {
  const lookup = resolveStatus(name);
  return 'entry' in lookup ? readStatus(core, lookup.entry).value : 0;
};

const readGameState = (core: DevCore): DevGameState => {
  const report = devTeleport.playState(core);
  if (report.code === TELEPORT_CODE.gateClosed) throw new Error(report.advice);
  const palace = devMemory.read(core, 'ram', PALACE_INDEX_RAM);
  const gameId: GameScreenId = report.indoors
    ? { kind: 'room', room: report.index, palace: palace === PALACE_NONE ? undefined : palace }
    : { kind: 'overworld', screen: report.index };
  const screen = screenForGameId(gameId);
  const { inArea } = report;
  return {
    screenId: screen?.id ?? null,
    screenName: screen?.name ?? null,
    gameId,
    position: {
      world: report.world,
      inArea,
      tile: { x: Math.floor(inArea.x / TILE_PX), y: Math.floor((inArea.y + HITBOX_TOP_PX) / TILE_PX) },
    },
    facing: report.facing,
    layer: report.layer,
    module: report.module,
    submodule: report.submodule,
    indoors: report.indoors,
    darkWorld: report.darkWorld,
    dialogueOpen: isDialogueOpen(report),
    messageIndex: devMemory.read(core, 'ram', MESSAGE_INDEX_RAM, 2),
    health: statusOf(core, 'health'),
    maxHealth: statusOf(core, 'max-health'),
    stage: statusOf(core, 'stage'),
    playState: { code: report.code, advice: report.advice },
  };
};

export { readGameState };
