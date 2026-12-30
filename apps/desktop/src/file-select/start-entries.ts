/* @layer renderer-hud @kind logic */
import type { FileSelectFrame } from '@rotp/game-core';
import type { HudMenuEntry } from '@rotp/hud';
import { START_PLACES } from './file-select.constants';

const startEntries = ({ startPlaces, startChoice }: FileSelectFrame): HudMenuEntry[] => START_PLACES.slice(0, startPlaces).map((id, index) => ({
  id, numbers: { file_line: index, active: 1, here: index === startChoice ? 1 : 0 }, texts: {},
}));

export { startEntries };
