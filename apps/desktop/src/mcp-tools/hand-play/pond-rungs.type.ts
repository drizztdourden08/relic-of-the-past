/* @layer renderer-app @kind types */
import type { CheckId } from '@rotp/game-data';
import type { PondAsk } from './check-sale.type';

interface PondRow {
  checkId: CheckId;
  kind: string;
  name: string;
  apName: null;
  opened: boolean;
  pond: PondAsk;
}

interface PondRungs {
  opened: ReadonlySet<CheckId>;
  rows: PondRow[];
}

export type { PondRungs };
