/* @layer renderer-components @kind types */
import type { NamePackSummary } from '@rotp/languages';

interface NamesPackListProps {
  packs: NamePackSummary[];
  selected: string | null;
  canPackage: boolean;
  isInstalled: (id: string) => boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
  onPackage: () => void;
  onFromPatch: () => void;
  onImport: () => void;
  importError: string | null;
}

export type { NamesPackListProps };
