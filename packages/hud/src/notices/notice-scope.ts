/* @layer shared-hud @kind logic */
import { NOTICE_KIND_CODES, NOTICE_TONE_CODES } from './notices.constants';
import type { HudNoticeValues } from '../types/hud-notices';

const noticeScope = (
  base: Readonly<Record<string, number>>, values: HudNoticeValues,
): Record<string, number> => ({
  ...base,
  notice_kind: NOTICE_KIND_CODES[values.kind],
  notice_tone: NOTICE_TONE_CODES[values.tone],
  notice_has_detail: values.detail ? 1 : 0,
  notice_has_picture: values.picture ? 1 : 0,
});

export { noticeScope };
