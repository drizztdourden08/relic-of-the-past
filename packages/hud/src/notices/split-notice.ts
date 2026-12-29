/* @layer shared-hud @kind logic */
import { HEAD_AND_REST, TRIM_MARK, WHOLE_UP_TO } from './notices.constants';
import type { HudNoticeValues, HudNotices } from '../types/hud-notices';

const trimmed = (text: string, trimAt?: number): string => (
  trimAt !== undefined && text.length > trimAt
    ? `${text.slice(0, Math.max(1, trimAt - TRIM_MARK.length)).trimEnd()}${TRIM_MARK}`
    : text
);

const naturalSplit = (title: string, splitAt: number): [string, string] | null => {
  const [, head = '', rest = ''] = HEAD_AND_REST.exec(title) ?? [];
  return rest && head.length <= splitAt ? [head, rest] : null;
};

const wordSplit = (title: string, splitAt: number): [string, string] | null => {
  const cut = title.length > splitAt * WHOLE_UP_TO ? title.lastIndexOf(' ', splitAt) : 0;
  return cut > 0 ? [title.slice(0, cut), title.slice(cut + 1)] : null;
};

const splitTitle = (values: HudNoticeValues, splitAt?: number): HudNoticeValues => {
  const { title, detail } = values;
  if (splitAt === undefined || detail || title.length <= splitAt) return values;
  const parts = naturalSplit(title, splitAt) ?? wordSplit(title, splitAt);
  return parts ? { ...values, title: parts[0], detail: parts[1] } : values;
};

const splitNotice = (values: HudNoticeValues, { splitAt, trimAt }: HudNotices): HudNoticeValues => {
  const { title, detail, ...rest } = splitTitle(values, splitAt);
  return { ...rest, title: trimmed(title, trimAt), ...(detail ? { detail: trimmed(detail, trimAt) } : {}) };
};

export { splitNotice };
