/* @layer renderer-components @kind types */
import type { NamePackSummary } from '@rotp/languages';

interface NamesPackRowProps {
  pack: NamePackSummary;
  selected: boolean;
  used: boolean;
  installed: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export type { NamesPackRowProps };
