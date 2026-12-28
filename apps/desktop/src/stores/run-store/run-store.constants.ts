/* @layer renderer-stores @kind constants */
import { EMPTY_RUN_INDEX } from '@rotp/run-record';
import type { RunStore } from './run-store.type';

const RUN_STORE_AT_REST: RunStore = {
  enabled: false,
  profileId: null,
  run: null,
  best: null,
  index: EMPTY_RUN_INDEX,
  refusal: null,
};

export { RUN_STORE_AT_REST };
