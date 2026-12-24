/* @layer renderer-components @kind types */
import type { NamePackSummary } from '@rotp/languages';
import type { ReplaceQuestion } from './pack-work';

type PackImport = {
  start: () => Promise<void>;
  busy: boolean;
  error: string | null;
  question: ReplaceQuestion;
};

interface NamesPackListProps {
  packs: NamePackSummary[];
  selected: string | null;
  canPackage: boolean;
  isInstalled: (id: string) => boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  newError: string | null;
  onNew: () => void;
  onPackage: () => void;
  onFromPatch: () => void;
  importing: PackImport;
}

export type { NamesPackListProps };
