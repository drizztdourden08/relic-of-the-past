/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { blockCompletedChecks } from '@rotp/navigation';
import type { CheckId } from '@rotp/game-data';

const useCompletedChecks = (block: Uint8Array): ReadonlySet<CheckId> => useMemo(() => blockCompletedChecks(block), [block]);

export { useCompletedChecks };
