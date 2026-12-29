/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { inputDisplaySource } from '@app/input-display/input-display-source';

const readStreamInput = (): StreamSlices['input'] => {
  const { readings, keys, active } = inputDisplaySource.getState();
  return { live: { readings, keys, active } };
};

export { readStreamInput };
