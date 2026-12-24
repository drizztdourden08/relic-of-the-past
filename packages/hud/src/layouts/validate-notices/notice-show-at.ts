/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, oneOf } from '../validate-box';
import { amountsAt } from './amounts-at';
import {
  NOTICE_ANCHORS, NOTICE_PLACE_KEYS, NOTICE_PLACE_NUMBERS, NOTICE_STACKS, NOTICE_TIMING_NUMBERS,
} from './validate-notices.constants';
import type { HudNoticePlace, HudNoticeShow, HudNoticeTiming } from '../../types/hud-notices';
import type { Issues } from '../validate-box';

const placeAt = (value: unknown, path: string, issues: Issues): HudNoticePlace | null => {
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ anchor, stack, gap?, insetX?, insetY?, max? }') });
    return null;
  }
  checkKeys(value, NOTICE_PLACE_KEYS, path, issues);
  const anchor = oneOf(value.anchor, NOTICE_ANCHORS, `${path}.anchor`, issues);
  const stack = oneOf(value.stack, NOTICE_STACKS, `${path}.stack`, issues);
  if (value.anchor === undefined) issues.push({ path: `${path}.anchor`, message: ISSUE.oneOf(NOTICE_ANCHORS) });
  if (value.stack === undefined) issues.push({ path: `${path}.stack`, message: ISSUE.oneOf(NOTICE_STACKS) });
  const amounts = amountsAt(value, NOTICE_PLACE_NUMBERS, path, issues);
  return anchor && stack ? { anchor, stack, ...amounts } : null;
};

const timingAt = (value: unknown, path: string, issues: Issues): HudNoticeTiming | null => {
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ stay, enter?, exit?, slide? }') });
    return null;
  }
  checkKeys(value, NOTICE_TIMING_NUMBERS, path, issues);
  const { stay, ...rest } = amountsAt(value, NOTICE_TIMING_NUMBERS, path, issues);
  if (stay) return { stay, ...rest };
  issues.push({ path: `${path}.stay`, message: ISSUE.noticeStay() });
  return null;
};

const noticeShowAt = (value: Record<string, unknown>, path: string, issues: Issues): HudNoticeShow | null => {
  const place = placeAt(value.place, `${path}.place`, issues);
  const timing = timingAt(value.timing, `${path}.timing`, issues);
  return place && timing ? { place, timing } : null;
};

export { noticeShowAt };
