/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import type { StateCountKind, StateCounts } from '@rotp/run-record';
import { platformFiles } from '../platform-files';

const countStateUse = (p: string, kind: StateCountKind, at: number): Promise<StateCounts> =>
  store.countStateUse(platformFiles(), p, kind, at);

export { countStateUse };
