/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import { WHIRLPOOL_SPRITE } from './dev-tools.constants';
import type { DevCore, Whirlpool } from './dev-tools.type';
import { readLiveSprites } from './live-sprites/read-live-sprites';

const readWhirlpools = (core: DevCore): Whirlpool[] => {
  const overworld = coreNumberCall(core, 'WasmDevWhirlpoolScreen');
  return overworld < 0 ? [] : readLiveSprites(core)
    .filter(({ type }) => type === WHIRLPOOL_SPRITE)
    .map(({ world }) => ({ at: world, overworld }));
};

export { readWhirlpools };
