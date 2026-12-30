/* @layer shared-run @kind logic */
import type { CallGroup } from './call-group.type';
import { DEBUG_READ_NAME, GROUP_OF_CALL, NEVER_NAME, READ_NAME, SETUP_NAME } from './call-groups.constants';

const callGroupOf = (name: string): CallGroup => {
  const listed = GROUP_OF_CALL.get(name);
  if (listed !== undefined) return listed;
  if (READ_NAME.test(name) || DEBUG_READ_NAME.test(name)) return 'read';
  if (NEVER_NAME.test(name)) return 'never';
  return SETUP_NAME.test(name) ? 'setup' : 'play';
};

export { callGroupOf };
