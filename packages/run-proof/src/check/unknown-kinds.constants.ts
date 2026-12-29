/* @layer shared-run @kind constants */
import type { FindingKind } from './proof-result.type';

const UNKNOWN_KINDS: ReadonlySet<FindingKind> = new Set<FindingKind>(['core', 'save', 'no-setup', 'no-mark']);

export { UNKNOWN_KINDS };
