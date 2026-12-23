/* @layer renderer-components @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { InstalledHudPack } from '@rotp/packs';

interface ImportedHudRowProps {
  hud: InstalledHudPack;
  about: string;
  open: boolean;
  busy: boolean;
  fromHookshop: boolean;
  copyRefusal: Message | null;
  onOpen: () => void;
  onCopy: () => void;
  onDelete: () => void;
}

export type { ImportedHudRowProps };
