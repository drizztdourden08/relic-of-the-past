/* @layer bridge-wasm @kind logic */
import { voidCall } from '../../bridge/wasm-call';
import { LINK_FOOT } from '../mist/mist.constants';
import { ROOM } from './puddles.constants';
import type { PuddleInputs } from './puddles.type';
import { sizeIn } from './size-in';

let hadCells = false;

// Send the same nine cells the fragment shader checks. Native movement can cross the irregular
// edge between renderer updates, so the core samples at the current simulation foot position.
const puddleFootsteps = (found: PuddleInputs, pools: number, [x, y]: readonly number[]): void => {
  const left = Math.floor(((x ?? 0) + LINK_FOOT.x) / ROOM.x) - 1;
  const top = Math.floor(((y ?? 0) + LINK_FOOT.y) / ROOM.y) - 1;
  let cells = 0;
  if (pools > 0) for (let i = 0; i < 9; i += 1) cells |= sizeIn(found, left + i % 3, top + Math.floor(i / 3)) << (i * 2);
  if (!cells && !hadCells) return;
  hadCells = cells !== 0;
  voidCall('WasmWeatherPuddleCells', { argTypes: ['number', 'number', 'number', 'number'], args: [left, top, cells, pools] });
};

export { puddleFootsteps };
