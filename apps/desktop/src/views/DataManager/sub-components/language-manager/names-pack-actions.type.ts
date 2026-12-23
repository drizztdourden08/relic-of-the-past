/* @layer renderer-components @kind types */
import type { NamePackSummary } from '@rotp/languages';
import type { PackRemovalBase } from '../pack-removal/pack-removal.type';

type NamesPackDeleteParams = PackRemovalBase & { packs: NamePackSummary[] };

type NamesPackActionsParams = Pick<PackRemovalBase, 'confirmUninstall' | 'onDeleteConfirm'> & {
  packs: NamePackSummary[];
  selectedPack: string | null;
  setSelectedPack: (id: string | null) => void;
  setSelected: (id: string | null) => void;
  refreshPacks: () => Promise<void>;
};

export type { NamesPackActionsParams, NamesPackDeleteParams };
