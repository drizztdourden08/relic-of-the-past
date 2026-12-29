/* @layer bridge-wasm @kind logic */
import { WIDEST_CAST_TURN } from './renderer.constants';

const castFacing = ([x, y]: readonly [number, number, number]): [number, number] => {
  const missing = Math.max(0, WIDEST_CAST_TURN - Math.asin(Math.min(1, Math.abs(y))));
  const turn = x * y > 0 ? -missing : missing;
  return [Math.cos(turn), Math.sin(turn)];
};

export { castFacing };
