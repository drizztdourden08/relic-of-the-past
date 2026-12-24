/* @layer renderer-components @kind logic */
import { getItem, shownItemOf, spriteFilename } from '@rotp/game-data';
import type { RunContext } from '@rotp/game-data';
import type { HudNoticeValues } from '@rotp/hud';
import { checkName, itemName } from '@app/game/record-text';
import type { CheckToastEntry } from '../CheckToasts.type';

const checkNoticeValues = ({ check, paid }: CheckToastEntry, run: RunContext): HudNoticeValues => {
  const place = checkName(check);
  if (check.kind === 'event') return { kind: 'check', tone: 'good', title: place };
  const foreign = run.foreignItems?.get(check.id);
  const shown = foreign === undefined ? shownItemOf({ check, run, receipt: paid }) : undefined;
  const item = shown ? getItem(shown) : undefined;
  const title = foreign ?? (item ? itemName(item) : undefined);
  if (title === undefined) return { kind: 'check', tone: 'good', title: place };
  const picture = spriteFilename(item?.spriteId);
  return { kind: 'check', tone: 'good', title, detail: place, ...(picture ? { picture } : {}) };
};

export { checkNoticeValues };
