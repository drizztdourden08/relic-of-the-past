/* @layer renderer-app @kind types */
import type { CheckId, CheckStatus } from '@rotp/game-data';

type SeedCheckState = 'opened' | 'open-now' | 'after-step' | 'closed';

interface SeedShelf {
  shelfCheck: CheckId;
  place: number;
  item: string | null;
  price: string | null;
  bought: boolean;
  onSale: boolean;
}

interface SeedCheck {
  id: CheckId;
  name: string;
  kind: string;
  area: string;
  screenId: string | null;
  state: SeedCheckState;
  opens?: string;
  shelf?: SeedShelf;
}

interface AreaChecks {
  area: string;
  opened: number;
  total: number;
  checks: Omit<SeedCheck, 'area'>[];
}

type ShowName = 'left' | 'open-now' | 'opened' | 'shops' | 'all';

type StateOf = Readonly<Record<CheckStatus, SeedCheckState>>;

export type { AreaChecks, SeedCheck, SeedCheckState, SeedShelf, ShowName, StateOf };
