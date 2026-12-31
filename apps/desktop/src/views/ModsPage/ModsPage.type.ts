/* @layer renderer-components @kind types */
import type { FoundMod, KeptVersion } from '@rotp/mods';
import type { RowNote } from './behavior/mod-list.type';

interface FoundModRowProps {
  mod: FoundMod;
  place: number | null;
  count: number;
  notes: readonly RowNote[];
  earlier: readonly KeptVersion[];
  disabled: boolean;
  onSwapNext: (id: string, step: -1 | 1) => void;
}

interface CrashNoticeProps {
  fresh: readonly string[];
  onStart: () => void;
}

interface RemoveModDialogProps {
  name: string;
  onRemove: (keepData: boolean) => void;
  onCancel: () => void;
}

export type { CrashNoticeProps, FoundModRowProps, RemoveModDialogProps };
