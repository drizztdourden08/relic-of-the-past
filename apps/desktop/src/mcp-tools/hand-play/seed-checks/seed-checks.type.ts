/* @layer renderer-app @kind types */
import type { CheckStatus } from '@rotp/game-data';

type SeedCheckState = 'opened' | 'open-now' | 'closed';

interface SeedShelf {
  sold: number;
  steps: number;
  item: string | null;
  price: string | null;
  bought: boolean;
}

interface SeedCheck {
  id: string;
  name: string;
  kind: string;
  area: string;
  screenId: string | null;
  state: SeedCheckState;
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
