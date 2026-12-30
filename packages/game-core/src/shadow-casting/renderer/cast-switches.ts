/* @layer bridge-wasm @kind logic */
import { BODY_DEPTH, FOOT_DEPTH } from './renderer.constants';
import type { CastDraw } from './renderer.type';

const castSwitches = ({ isUnder, base, lift, isRound, girth }: CastDraw['cast'], { share, lamp }: CastDraw['light'], use: CastDraw['use']): Record<string, number> => ({
  u_share: share, u_isLamp: Number(lamp !== null), u_isWhole: Number(use === 'channel'), u_isTint: Number(use === 'tint'), u_isUnder: Number(isUnder), u_base: base, u_lift: lift, u_depth: isRound ? girth * BODY_DEPTH : FOOT_DEPTH,
});

export { castSwitches };
