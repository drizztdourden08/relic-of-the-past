/* @layer renderer-stores @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { HomeResponse, ItemCardView } from '@rotp/hub-contracts';

interface CatalogState {
  home: HomeResponse | null;
  items: ItemCardView[];
  loading: boolean;
  error: Text | null;
}

interface HookshopCatalogStore extends CatalogState {
  loaded: boolean;
  generation: number;
  load: (onSignedOut: () => void) => Promise<void>;
  clear: () => void;
}

export type { CatalogState, HookshopCatalogStore };
