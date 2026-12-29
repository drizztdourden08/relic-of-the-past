/* @layer shared-run @kind logic */
import { callGroupOf } from '../calls/call-group-of';
import type { ProofCall } from '../log/proof-log.type';
import type { CallReader } from './create-call-reader.type';
import { DRAWN_NAMES, LAST_VALUE_NAME } from './setup.constants';

const setupValues = (calls: readonly ProofCall[], blobs: readonly Uint8Array[], reader: CallReader): Map<string, string> => {
  const values = new Map<string, string>();
  calls.filter(({ name }) => !DRAWN_NAMES.has(name) && callGroupOf(name) !== 'memory').forEach((call) => {
    const slot = reader.slotOf(call);
    const value = reader.valueOf(call, blobs);
    values.set(slot, LAST_VALUE_NAME.test(call.name) ? value : `${values.get(slot) ?? ''}${value}\n`);
  });
  return values;
};

export { setupValues };
