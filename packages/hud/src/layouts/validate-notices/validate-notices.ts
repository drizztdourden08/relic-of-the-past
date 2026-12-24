/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord } from '../validate-box';
import { validateNode } from '../validate-node';
import { amountsAt } from './amounts-at';
import { noticeShowAt } from './notice-show-at';
import { NOTICES_KEYS, NOTICES_PATH, NOTICE_LENGTHS, NOTICE_SHOW_KEYS, NOTICE_TEXTS } from './validate-notices.constants';
import type { HudNoticeShow, HudNotices } from '../../types/hud-notices';
import type { HudContainer } from '../../types/hud-node';
import type { Issues } from '../validate-box';

const bannerAt = (value: unknown, issues: Issues): HudNoticeShow | null => {
  const path = `${NOTICES_PATH}.banner`;
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ place, timing }') });
    return null;
  }
  checkKeys(value, NOTICE_SHOW_KEYS, path, issues);
  return noticeShowAt(value, path, issues);
};

const designAt = (value: unknown, issues: Issues, seen: Set<string>): HudContainer | null => {
  const path = `${NOTICES_PATH}.node`;
  const node = validateNode(value, path, { issues, seen, context: { texts: NOTICE_TEXTS } });
  if (!node) return null;
  if (node.kind !== 'container') {
    issues.push({ path, message: ISSUE.noticeDesign() });
    return null;
  }
  return node;
};

const validateNotices = (value: unknown, issues: Issues, seen: Set<string>): HudNotices | null => {
  if (!isRecord(value)) {
    issues.push({ path: NOTICES_PATH, message: ISSUE.shape('{ place, timing, banner, node }') });
    return null;
  }
  checkKeys(value, NOTICES_KEYS, NOTICES_PATH, issues);
  const show = noticeShowAt(value, NOTICES_PATH, issues);
  const banner = bannerAt(value.banner, issues);
  const node = designAt(value.node, issues, seen);
  const lengths = amountsAt(value, NOTICE_LENGTHS, NOTICES_PATH, issues);
  return show && banner && node ? { ...show, banner, ...lengths, node } : null;
};

export { validateNotices };
