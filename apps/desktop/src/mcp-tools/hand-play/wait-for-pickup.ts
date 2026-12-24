/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import { besideDrop } from './beside-drop';
import { FALL_WAIT_FRAMES, FLED, NOT_TAKEN, OTHER_FLOOR, PICKUP_WAIT_FRAMES, STILL_IN_AIR } from './collect-drops.constants';
import type { DropCase, DropRun } from './collect-drops.type';
import { SETTLE_FRAMES } from './hand-play.constants';
import { STOP_TEXTS } from './press-watch.constants';
import { touchesDrop } from './touches-drop';

const waitForPickup = async ({ core, watch }: DropRun, item: DropCase): Promise<string | undefined> => {
  let touched = 0;
  for (let ran = 0; ran < FALL_WAIT_FRAMES; ran += SETTLE_FRAMES) {
    if (!(await watch.pad.hold(0, SETTLE_FRAMES))) return STOP_TEXTS['core-stopped'];
    if (item.fate !== 'ground') return undefined;
    const { layer, world } = devTeleport.playState(core);
    if (layer !== item.drop.floor) return OTHER_FLOOR;
    if (!besideDrop(item.drop, world)) return FLED;
    if (touchesDrop(item.drop, world)) touched += SETTLE_FRAMES;
    if (touched >= PICKUP_WAIT_FRAMES) return NOT_TAKEN;
    if (watch.pad.isOutOfTime()) return STOP_TEXTS['time-limit'];
  }
  return STILL_IN_AIR;
};

export { waitForPickup };
