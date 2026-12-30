/* @layer shared-run @kind constants */
import type { FindingKind } from './proof-result.type';

const UNKNOWN_KINDS: ReadonlySet<FindingKind> = new Set<FindingKind>(['head', 'save', 'no-setup', 'no-mark']);

export { UNKNOWN_KINDS };
