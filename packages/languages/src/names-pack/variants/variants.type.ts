/* @layer shared-storage @kind types */
import type { PackNames } from '../../messages/names';

type NamePackUse = { setId: string; packs: readonly string[] };

type NameVariant = { code: string; packs: PackNames[]; missing: string[] };

export type { NamePackUse, NameVariant };
