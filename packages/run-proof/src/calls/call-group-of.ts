/* @layer shared-run @kind logic */
import type { SortedCall } from './call-group.type';
import { GROUP_OF_CALL } from './call-table.constants';

const callGroupOf = (name: string): SortedCall => GROUP_OF_CALL.get(name) ?? 'unsorted';

export { callGroupOf };
