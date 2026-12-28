/* @layer shared-run @kind logic */
import { BLOCK_BYTES, SHA256_INIT } from './sha256.constants';
import { sha256Padded } from './sha256-padded';
import { sha256Round } from './sha256-round';
import { sha256Schedule } from './sha256-schedule';

const sha256Hex = (text: string): string => {
  const view = sha256Padded(text);
  let state: number[] = [...SHA256_INIT];
  for (let offset = 0; offset < view.byteLength; offset += BLOCK_BYTES) {
    state = sha256Round(state, sha256Schedule(view, offset));
  }
  return state.map((word) => word.toString(16).padStart(8, '0')).join('');
};

export { sha256Hex };
