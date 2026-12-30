/* @layer bridge-wasm @kind logic */
import type { CastDraw } from './renderer.type';

const castSwitches = ({ isUnder }: CastDraw['cast'], { share, lamp }: CastDraw['light'], use: CastDraw['use']): Record<string, number> => ({
  u_share: share, u_isLamp: Number(lamp !== null), u_isWhole: Number(use === 'channel'), u_isTint: Number(use === 'tint'), u_isUnder: Number(isUnder),
});

export { castSwitches };
