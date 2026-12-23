/* @layer shared-storage @kind types */
import type { RefToken } from '../../messages/tokens/parse-ref.type';

type EntryPattern = { pattern: RegExp; refs: RefToken[] };

export type { EntryPattern };
