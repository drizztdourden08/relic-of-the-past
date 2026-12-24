/* @layer renderer-components @kind types */
import type { DialogueEntry } from '@rotp/languages';

type SetChanges = {
  id: string;
  parts: Record<string, unknown>;
  dropped: string[];
  lines: DialogueEntry[];
};

export type { SetChanges };
