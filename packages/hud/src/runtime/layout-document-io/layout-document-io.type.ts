/* @layer renderer-lib @kind types */
import type { Issues } from '../../layouts/issue-texts';
import type { HudLayout } from '../../types';

interface StoredLayouts {
  documents: HudLayout[];
  problems: { id: string; errors: Issues }[];
}

export type { StoredLayouts };
