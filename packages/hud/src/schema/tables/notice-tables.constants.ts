/* @layer shared-hud @kind constants */
import { HUD_NOTICE_ANCHORS, HUD_NOTICE_STACKS } from '../choices.constants';
import type { HudNoticePlace, HudNoticeShow, HudNoticeTiming, HudNotices } from '../../types';
import type { HudFieldTable } from '../schema.type';

const NOTICE_PLACE_TABLE: HudFieldTable<HudNoticePlace> = {
  anchor: {
    type: 'choice', group: 'placement', required: true, choices: HUD_NOTICE_ANCHORS, default: 'bottom-right',
    label: { key: 'hud:schema.notice.anchor' },
  },
  stack: {
    type: 'choice', group: 'placement', required: true, choices: HUD_NOTICE_STACKS, default: 'up',
    label: { key: 'hud:schema.notice.stack' },
  },
  gap: { type: 'integer', group: 'placement', min: 0, label: { key: 'hud:schema.notice.gap' } },
  insetX: { type: 'integer', group: 'placement', min: 0, label: { key: 'hud:schema.notice.inset-x' } },
  insetY: { type: 'integer', group: 'placement', min: 0, label: { key: 'hud:schema.notice.inset-y' } },
  max: { type: 'integer', group: 'placement', min: 1, label: { key: 'hud:schema.notice.max' } },
};

const NOTICE_TIMING_TABLE: HudFieldTable<HudNoticeTiming> = {
  stay: { type: 'integer', group: 'motion', required: true, min: 0, default: 5000, label: { key: 'hud:schema.notice.stay' } },
  enter: { type: 'integer', group: 'motion', min: 0, label: { key: 'hud:schema.notice.enter' } },
  exit: { type: 'integer', group: 'motion', min: 0, label: { key: 'hud:schema.notice.exit' } },
  slide: { type: 'integer', group: 'motion', min: 0, label: { key: 'hud:schema.notice.slide' } },
};

const NOTICE_SHOW_TABLE: HudFieldTable<HudNoticeShow> = {
  place: { type: 'object', of: 'notice-place', group: 'placement', required: true, label: { key: 'hud:schema.notice.place' } },
  timing: { type: 'object', of: 'notice-timing', group: 'motion', required: true, label: { key: 'hud:schema.notice.timing' } },
};

const NOTICES_TABLE: HudFieldTable<HudNotices> = {
  ...NOTICE_SHOW_TABLE,
  banner: {
    type: 'object', of: 'notice-show', group: 'content', required: true, label: { key: 'hud:schema.notice.banner' },
    note: { key: 'hud:schema.notice.banner.note' },
  },
  splitAt: {
    type: 'integer', group: 'content', min: 1, label: { key: 'hud:schema.notice.split-at' },
    note: { key: 'hud:schema.notice.split-at.note' },
  },
  trimAt: {
    type: 'integer', group: 'content', min: 1, label: { key: 'hud:schema.notice.trim-at' },
    note: { key: 'hud:schema.notice.trim-at.note' },
  },
  node: { type: 'root', group: 'tree', required: true, label: { key: 'hud:schema.notice.node' } },
};

export { NOTICES_TABLE, NOTICE_PLACE_TABLE, NOTICE_SHOW_TABLE, NOTICE_TIMING_TABLE };
