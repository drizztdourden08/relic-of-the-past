/* @layer bridge-wasm @kind logic */
import type { ScreenRecord } from '@rotp/game-data';
import { cameFrom } from './came-from';
import { coreNumberCall } from './core-number-call';
import { devMemory } from './dev-memory';
import type { DevCore } from './dev-tools.type';
import { fittingScreens } from './fitting-screens';
import { overworldRecord } from './overworld-record';
import { ENTRANCE_RAM, NOT_MOVED } from './overworld-screens.constants';
import type { SharedRoom } from './overworld-screens.type';

const labelsOf = (screens: readonly ScreenRecord[]): string => screens.map(({ id, name }) => `${id}: ${name}`).join(', ');

const outdoorsOf = (core: DevCore): number => {
  const ownDoor = coreNumberCall(core, 'WasmGetScreenOfPlace');
  return ownDoor === NOT_MOVED ? cameFrom(core, false) : ownDoor;
};

const sharedRoom = (core: DevCore, room: number): SharedRoom | null => {
  const entrance = devMemory.read(core, 'ram', ENTRANCE_RAM);
  const { screens, fitting, isSure } = fittingScreens({ room, entrance, outdoors: overworldRecord(outdoorsOf(core))?.id });
  const [first] = screens;
  if (first === undefined || screens.length === 1) return null;
  const note = fitting.length === 1 && isSure ? null
    : `the game uses this room for more than one place and cannot tell them apart now: it is one of ${labelsOf(fitting)}`;
  return { record: fitting[0] ?? first, note };
};

export { sharedRoom };
