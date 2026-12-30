/* @layer bridge-wasm @kind logic */
import type { Pulse } from './storm.type';

const pulseAt = ({ start, peak, rise, fall }: Pulse, clock: number): number => {
  const since = clock - start;
  if (since < 0) return 0;
  return since < rise ? peak * ((since + 1) / rise) : peak * Math.exp((rise - since) / fall);
};

export { pulseAt };
