/* @layer renderer-lib @kind logic */
import { unsortedExports } from '@rotp/run-proof';
import { log } from '../../log-bus';

const tellUnsortedCalls = (core: object): void => {
  const names = unsortedExports(core);
  if (names.length === 0) return;
  log.app(`[Race] The check of a race does not know ${names.length} call(s) of the core. Sort them in packages/run-proof/src/calls/table: ${names.join(', ')}`, 'warn');
};

export { tellUnsortedCalls };
