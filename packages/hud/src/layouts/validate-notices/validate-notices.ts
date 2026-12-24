/* @layer shared-hud @kind logic */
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
    issues.push(`${path}: expected { place, timing } for the name of a place`);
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
    issues.push(`${path}: the design of one notice is a container`);
    return null;
  }
  return node;
};

const validateNotices = (value: unknown, issues: Issues, seen: Set<string>): HudNotices | null => {
  if (!isRecord(value)) {
    issues.push(`${NOTICES_PATH}: expected { place, timing, banner, node }`);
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
