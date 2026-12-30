/* @layer renderer-components @kind logic */
import { getItem, itemSpriteFile, shownItemOf, spriteFilename } from '@rotp/game-data';
import type { CheckRecord, ItemRecord, RunContext } from '@rotp/game-data';
import type { HudNoticeValues } from '@rotp/hud';
import { liveSettingsNow } from '@app/game/live-settings';
import { checkName, itemName } from '@app/game/record-text';
import type { CheckToastEntry } from '../CheckToasts.type';
import { momentLines } from './moment-lines';

const noticeOf = (title: string, details: readonly string[]): HudNoticeValues =>
  ({ kind: 'check', tone: 'good', title, ...(details.length > 0 ? { detail: details.join(' · ') } : {}) });

const pictureOf = (item: ItemRecord): string | undefined => {
  const plain = liveSettingsNow()?.coloredRupees === false ? spriteFilename(item.spriteId) : undefined;
  return plain ?? itemSpriteFile(item);
};

const shownPicture = ({ id }: CheckRecord, item: ItemRecord | undefined, run: RunContext): string | undefined =>
  (item ? pictureOf(item) : run.itemPictures?.get(id));

const checkNoticeValues = (moment: CheckToastEntry, run: RunContext): HudNoticeValues => {
  const { check, paid } = moment;
  const place = checkName(check);
  const lines = momentLines(moment);
  if (check.kind === 'event') return noticeOf(place, lines);
  const foreign = run.foreignItems?.get(check.id);
  const shown = foreign === undefined ? shownItemOf({ check, run, receipt: paid }) : undefined;
  const item = shown ? getItem(shown) : undefined;
  const title = foreign ?? (item ? itemName(item) : undefined);
  if (title === undefined) return noticeOf(place, lines);
  const picture = shownPicture(check, item, run);
  return { ...noticeOf(title, [place, ...lines]), ...(picture ? { picture } : {}) };
};

export { checkNoticeValues };
