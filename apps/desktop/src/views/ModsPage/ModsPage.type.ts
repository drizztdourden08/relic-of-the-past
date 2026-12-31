/* @layer renderer-components @kind types */
import type { useT } from '@drizztdourden08/brock-react';
import type { FoundMod, KeptVersion, ModPack } from '@rotp/mods';
import type { RowNote } from './behavior/mod-list.type';

interface FoundModRowProps {
  mod: FoundMod;
  place: number | null;
  count: number;
  notes: readonly RowNote[];
  earlier: readonly KeptVersion[];
  disabled: boolean;
  onSwapNext: (id: string, step: -1 | 1) => void;
  onTake: (pack: ModPack) => void;
}

interface RowTools {
  id: string;
  t: ReturnType<typeof useT>;
  onTake: (pack: ModPack) => void;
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

export type { CrashNoticeProps, FoundModRowProps, RemoveModDialogProps, RowTools };
