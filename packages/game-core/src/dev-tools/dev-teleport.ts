/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import { FACINGS, KEEP, WAIT_FRAMES_DEFAULT } from './dev-tools.constants';
import type { DevCore, Facing, FrontSpot, Point, TeleportReport } from './dev-tools.type';
import { readFrontSpot } from './read-front-spot';
import { readTeleportReport } from './read-teleport-report';

const facingArg = (facing: Facing | undefined): number => (facing ? FACINGS.indexOf(facing) : KEEP);

const reported = (core: DevCore, exportName: string, ...args: number[]): TeleportReport =>
  readTeleportReport(core, coreNumberCall(core, exportName, ...args));

/**
 * The developer teleport exports of the core, one method each. Every method takes the
 * core module, so a node script with a headless core calls them the same way the app does.
 * Positions are pixels from the top-left corner of the area; `null` keeps the arrival spot.
 */
const devTeleport = {
  playState: (core: DevCore): TeleportReport => reported(core, 'WasmDevPlayState'),

  wait: (core: DevCore, maxFrames: number = WAIT_FRAMES_DEFAULT): TeleportReport =>
    reported(core, 'WasmDevTeleportWait', maxFrames),

  checkPosition: (core: DevCore, at: Point, flags = 0): TeleportReport =>
    reported(core, 'WasmDevCheckPosition', at.x, at.y, flags),

  placeLink: (core: DevCore, at: Point | null, facing?: Facing, flags = 0): TeleportReport =>
    reported(core, 'WasmDevPlaceLink', at?.x ?? KEEP, at?.y ?? KEEP, facingArg(facing), flags),

  toOverworld: (core: DevCore, screen: number, at: Point | null, facing?: Facing, flags = 0): TeleportReport =>
    reported(core, 'WasmDevTeleportOverworld', screen, at?.x ?? KEEP, at?.y ?? KEEP, facingArg(facing), flags),

  toRoom: (
    core: DevCore, room: number, entrance: number, at: Point | null, facing?: Facing, flags = 0,
  ): TeleportReport =>
    reported(core, 'WasmDevTeleportRoom', room, entrance, at?.x ?? KEEP, at?.y ?? KEEP, facingArg(facing), flags),

  entranceRoom: (core: DevCore, entrance: number): number => coreNumberCall(core, 'WasmDevEntranceRoom', entrance),

  entranceForRoom: (core: DevCore, room: number, nth = 0): number =>
    coreNumberCall(core, 'WasmDevEntranceForRoom', room, nth),

  runFrames: (core: DevCore, frames: number, inputs = 0): void => {
    for (let frame = 0; frame < frames; frame += 1) coreNumberCall(core, 'WasmDevRunFrame', inputs);
  },

  findSprite: (core: DevCore, spriteType: number, nth = 0): number =>
    coreNumberCall(core, 'WasmDevFindSprite', spriteType, nth),

  frontOfSprite: (core: DevCore, slot: number): FrontSpot =>
    readFrontSpot(core, coreNumberCall(core, 'WasmDevFrontOfSprite', slot)),

  frontOfChest: (core: DevCore, chest: number): FrontSpot =>
    readFrontSpot(core, coreNumberCall(core, 'WasmDevFrontOfChest', chest)),
};

export { devTeleport };
