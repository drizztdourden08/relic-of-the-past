/* @layer shared-hud @kind logic */
import { expand } from '../engine/expand';
import { resolveVisible } from '../engine/resolve-box';
import { noticeDocument, noticeScope } from '../notices';
import { NOTICES_SCREEN, NOTICE_KINDS, NOTICE_TONES, SAMPLE_TITLE } from './shipping.constants';
import type { MeasureContext } from '../engine/engine.type';
import type { HudNode } from '../types/hud-node';
import type { HudNoticeKind, HudNoticeValues, HudNotices } from '../types/hud-notices';
import type { HudShipProblem } from './shipping.type';

const drawsTitle = (node: HudNode, ctx: MeasureContext): boolean => {
  if (!resolveVisible(node, ctx)) return false;
  if (node.kind === 'container') return node.children.some((child) => drawsTitle(child, ctx));
  const { element } = node;
  return element.type === 'text' && typeof element.value === 'string' && element.value.includes(SAMPLE_TITLE);
};

const saysTitle = (notices: HudNotices, kind: HudNoticeKind): boolean => NOTICE_TONES.some((tone) => {
  const values: HudNoticeValues = { kind, tone, title: SAMPLE_TITLE };
  const ctx: MeasureContext = { scope: noticeScope({}, values) };
  return drawsTitle(expand(noticeDocument(notices, values).screen, ctx), ctx);
});

const untitledNotices = (notices: HudNotices): HudShipProblem[] => NOTICE_KINDS
  .filter((kind) => !saysTitle(notices, kind))
  .map((notice) => ({ code: 'notice-untitled', screen: NOTICES_SCREEN, notice }));

export { untitledNotices };
