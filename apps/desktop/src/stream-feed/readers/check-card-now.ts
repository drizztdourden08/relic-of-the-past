/* @layer renderer-lib @kind logic */
import { shownItemOf } from '@rotp/game-data';
import type { CheckRecord, ItemId, RunContext } from '@rotp/game-data';
import type { StreamCard } from '@rotp/stream-views';

const checkCardNow = (check: CheckRecord, run: RunContext, paid?: ItemId): StreamCard => ({
  checkId: check.id,
  item: shownItemOf({ check, run, receipt: paid }) ?? null,
  foreignItem: run.foreignItems?.get(check.id) ?? null,
  picture: run.itemPictures?.get(check.id) ?? null,
});

export { checkCardNow };
