/* @layer shared-run @kind constants */
import { GRANT_CALLS } from './table/grant-calls.constants';
import { MEMORY_CALLS } from './table/memory-calls.constants';
import { NEVER_CALLS } from './table/never-calls.constants';
import { OWN_CALLS } from './table/own-calls.constants';
import { PAD_CALLS } from './table/pad-calls.constants';
import { PLAY_CALLS } from './table/play-calls.constants';
import { QUIET_CALLS } from './table/quiet-calls.constants';
import { READ_CALLS } from './table/read-calls.constants';
import { SETUP_CALLS } from './table/setup-calls.constants';
import { TEST_CALLS } from './table/test-calls.constants';
import type { CallGroup, SortedCall } from './call-group.type';

const CALL_TABLE: Readonly<Record<CallGroup, readonly string[]>> = {
  play: PLAY_CALLS,
  setup: SETUP_CALLS,
  own: OWN_CALLS,
  read: READ_CALLS,
  quiet: QUIET_CALLS,
  pad: PAD_CALLS,
  memory: MEMORY_CALLS,
  grant: GRANT_CALLS,
  never: NEVER_CALLS,
  test: TEST_CALLS,
};

const GROUP_OF_CALL: ReadonlyMap<string, CallGroup> = new Map(
  (Object.keys(CALL_TABLE) as CallGroup[]).flatMap((group) => CALL_TABLE[group].map((name) => [name, group] as const)),
);

const UNLOGGED_GROUPS: ReadonlySet<SortedCall> = new Set<SortedCall>(['read', 'pad', 'quiet']);

const UNCOMPARED_GROUPS: ReadonlySet<SortedCall> = new Set<SortedCall>(['memory', 'own', 'test', 'unsorted']);

const UNKNOWN_GROUPS: ReadonlySet<SortedCall> = new Set<SortedCall>(['test', 'unsorted']);

const EXPORT_NAME = /^_(Wasm[A-Z]\w*)$/;

export { EXPORT_NAME, GROUP_OF_CALL, UNCOMPARED_GROUPS, UNKNOWN_GROUPS, UNLOGGED_GROUPS };
