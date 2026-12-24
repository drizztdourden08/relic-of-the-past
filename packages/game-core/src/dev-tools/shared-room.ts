/* @layer bridge-wasm @kind logic */
import { find } from '@rotp/game-data';
import type { ScreenRecord } from '@rotp/game-data';
import { devMemory } from './dev-memory';
import type { DevCore } from './dev-tools.type';
import { overworldRecord } from './overworld-record';
import { overworldScreenOf } from './overworld-screen-of';
import { ENTRANCE_MATCH, ENTRANCE_RAM, EXIT_AREA_RAM, EXIT_X_RAM, EXIT_Y_RAM, OUTDOOR_MATCH } from './overworld-screens.constants';
import type { SharedRoom } from './overworld-screens.type';
import { screenNeighbours } from './screen-neighbours';

const outdoorScreenId = (core: DevCore): string | undefined => {
  const at = { x: devMemory.read(core, 'ram', EXIT_X_RAM, 2), y: devMemory.read(core, 'ram', EXIT_Y_RAM, 2) };
  return overworldRecord(overworldScreenOf(at, devMemory.read(core, 'ram', EXIT_AREA_RAM, 2)))?.id;
};

const labelsOf = (screens: readonly ScreenRecord[]): string => screens.map(({ id, name }) => `${id}: ${name}`).join(', ');

const sharedRoom = (core: DevCore, room: number): SharedRoom | null => {
  const screens = find('screen', ({ gameId }) => gameId.roomIndex === room && gameId.palaceIndex === undefined);
  const [first] = screens;
  if (first === undefined || screens.length === 1) return null;
  const entrance = devMemory.read(core, 'ram', ENTRANCE_RAM);
  const outdoors = outdoorScreenId(core);
  const neighbours = screenNeighbours();
  const scoreOf = ({ id, gameId }: ScreenRecord): number =>
    (gameId.entranceId === entrance ? ENTRANCE_MATCH : 0)
    + (outdoors !== undefined && neighbours.get(id)?.includes(outdoors) ? OUTDOOR_MATCH : 0);
  const best = Math.max(...screens.map(scoreOf));
  const fitting = screens.filter((screen) => scoreOf(screen) === best);
  const note = fitting.length === 1 && best > 0 ? null
    : `the game uses this room for more than one place and cannot tell them apart now: it is one of ${labelsOf(fitting)}`;
  return { record: fitting[0] ?? first, note };
};

export { sharedRoom };
