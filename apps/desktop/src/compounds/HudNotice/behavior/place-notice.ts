/* @layer renderer-hud @kind logic */
import { hudDataScope, layoutHud, noticeDocument, noticeScope, splitNotice, unionOf } from '@rotp/hud';
import type { HudNoticeValues, HudNotices } from '@rotp/hud';
import { NOTICE_CONTENT, NOTICE_VIEW } from '../HudNotice.constants';
import type { PlacedNotice } from '../HudNotice.type';

const placeNotice = (design: HudNotices, told: HudNoticeValues, streamer: boolean): PlacedNotice | null => {
  const values = splitNotice(told, design);
  const scope = noticeScope(hudDataScope(NOTICE_CONTENT.vitals, 0, undefined, streamer), values);
  const nodes = layoutHud(noticeDocument(design, values), NOTICE_VIEW, { scope });
  const ink = nodes.filter((placed) => placed.node.kind === 'element');
  if (!ink.length) return null;
  return { nodes, box: unionOf(ink.map((placed) => placed.rect)), scope };
};

export { placeNotice };
