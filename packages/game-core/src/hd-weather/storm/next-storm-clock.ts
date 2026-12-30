/* @layer bridge-wasm @kind logic */
import type { StormClock } from './storm.type';

const nextStormClock = ({ last, round }: StormClock, clock: number): StormClock =>
  ({ last: clock, round: clock < last ? round + 1 : round });

export { nextStormClock };
