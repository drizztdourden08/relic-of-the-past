/* @layer shared-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { IssueBox, IssueItem, IssueMenuThing, IssueOwner } from './issue-texts.type';

const RULE_ISSUES = {
  missing: () => msg('hud:issue.missing'),
  needs: (owner: IssueOwner, field: string) => msg('hud:issue.needs', { owner, field }),
  needsText: (owner: IssueOwner, field: string) => msg('hud:issue.needs-text', { owner, field }),
  atLeastOne: (what: IssueItem) => msg('hud:issue.at-least-one', { what }),
  colourNeeded: () => msg('hud:issue.colour-needed'),
  englishNeeded: () => msg('hud:issue.english-needed'),
  screenNeeded: () => msg('hud:issue.screen-needed'),
  pageNeedsRoot: () => msg('hud:issue.page-needs-root'),
  countNeeded: () => msg('hud:issue.count-needed'),
  countOrListNeeded: () => msg('hud:issue.count-or-list-needed'),
  countAndList: () => msg('hud:issue.count-and-list'),
  twoKeyframes: () => msg('hud:issue.two-keyframes'),
  emptyTransition: () => msg('hud:issue.empty-transition'),
  noticeStay: () => msg('hud:issue.notice-stay'),
  noticeDesign: () => msg('hud:issue.notice-design'),
  menuOnly: (what: IssueMenuThing) => msg('hud:issue.menu-only', { what }),
  menuElement: (type: string) => msg('hud:issue.menu-element', { type }),
  partOutside: () => msg('hud:issue.part-outside'),
  shapeTakes: (shape: string, field: string) => msg('hud:issue.shape-takes', { shape, field }),
  lookTakes: (look: string, field: string) => msg('hud:issue.look-takes', { look, field }),
  glyphSource: () => msg('hud:issue.glyph-source'),
  containOnly: () => msg('hud:issue.contain-only'),
  rootContainer: (box: IssueBox) => msg('hud:issue.root-container', { box }),
  rootFixed: (box: IssueBox, field: string) => msg('hud:issue.root-fixed', { box, field }),
  streamerWidth: () => msg('hud:issue.streamer-width'),
  streamerHeight: () => msg('hud:issue.streamer-height'),
};

export { RULE_ISSUES };
