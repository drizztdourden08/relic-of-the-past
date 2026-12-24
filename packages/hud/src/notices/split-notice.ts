/* @layer shared-hud @kind logic */
import { TRIM_MARK } from './notices.constants';
import type { HudNoticeValues, HudNotices } from '../types/hud-notices';

const trimmed = (text: string, trimAt?: number): string => (
  trimAt !== undefined && text.length > trimAt
    ? `${text.slice(0, Math.max(1, trimAt - TRIM_MARK.length)).trimEnd()}${TRIM_MARK}`
    : text
);

const splitTitle = (values: HudNoticeValues, splitAt?: number): HudNoticeValues => {
  const { title, detail } = values;
  if (splitAt === undefined || detail || title.length <= splitAt) return values;
  const cut = title.lastIndexOf(' ', splitAt);
  return cut > 0 ? { ...values, title: title.slice(0, cut), detail: title.slice(cut + 1) } : values;
};

const splitNotice = (values: HudNoticeValues, { splitAt, trimAt }: HudNotices): HudNoticeValues => {
  const { title, detail, ...rest } = splitTitle(values, splitAt);
  return { ...rest, title: trimmed(title, trimAt), ...(detail ? { detail: trimmed(detail, trimAt) } : {}) };
};

export { splitNotice };
