/* @layer packages @kind types */
import type { NameKind } from '../mod-finding.type';

interface NameMark { pattern: RegExp; what: NameKind }

export type { NameMark };
