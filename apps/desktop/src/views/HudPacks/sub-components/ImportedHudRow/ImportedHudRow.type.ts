/* @layer renderer-components @kind types */
import type { InstalledHudPack } from '@rotp/packs';

interface ImportedHudRowProps {
  hud: InstalledHudPack;
  about: string;
  open: boolean;
  busy: boolean;
  fromHookshop: boolean;
  onOpen: () => void;
  onCopy: () => void;
  onDelete: () => void;
}

export type { ImportedHudRowProps };
