/* @layer renderer-components @kind types */
import type { NamePackSummary, PackCoverage } from '@rotp/languages';

interface LayerListProps {
  packs: NamePackSummary[];
  order: readonly string[];
  setName: string | null;
  setBase: string | null;
  coverage: Record<string, PackCoverage>;
  titleOf: (id: string) => string;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onRaise: (id: string) => void;
}

export type { LayerListProps };
