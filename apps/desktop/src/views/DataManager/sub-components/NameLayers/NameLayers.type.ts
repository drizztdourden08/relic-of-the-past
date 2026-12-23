/* @layer renderer-components @kind types */
import type { LayerReport, NamePackSummary, PackCoverage } from '@rotp/languages';

interface NameLayersProps {
  packId: string;
  packs: NamePackSummary[];
  onSetCreated: () => Promise<void>;
}

interface LayerRow {
  id: string;
  title: string;
  missing: boolean;
  coverage: PackCoverage | null;
}

interface LayerState {
  setName: string | null;
  report: LayerReport | null;
  coverage: Record<string, PackCoverage>;
  loading: boolean;
}

type LayerActionsParams = {
  packId: string;
  profile: Profile | null;
  order: readonly string[];
  onSetCreated: () => Promise<void>;
};

export type { LayerActionsParams, LayerRow, LayerState, NameLayersProps };
