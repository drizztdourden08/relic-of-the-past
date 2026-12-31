/* @layer packages @kind types */
import type { NameKind } from '../mod-finding.type';

type Knows = Readonly<Record<NameKind, (name: string) => boolean>>;

export type { Knows };
