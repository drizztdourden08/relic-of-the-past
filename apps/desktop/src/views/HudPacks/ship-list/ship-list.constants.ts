/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudNoticeKind, HudReachedList } from '@rotp/hud';
import type { AddedSlot, ShipPoint } from './ship-list.type';

const SOUND_POINT = 'sound';
const PLACE_MARK = ' > ';
const LIST_MARK = ', ';

const listPoint = (list: HudReachedList, label: Message): ShipPoint => ({
  id: list, label, inMenu: true, covers: (problem) => problem.code === 'entries-not-reached' && problem.list === list,
});

const SHIP_POINTS: readonly ShipPoint[] = [
  { id: SOUND_POINT, label: msg('hud-editor:ship.point.sound'), covers: ({ code }) => code === 'broken' },
  {
    id: 'notices',
    label: msg('hud-editor:ship.point.notices'),
    covers: ({ code }) => code === 'notices-missing' || code === 'notice-untitled',
  },
  { id: 'menu', label: msg('hud-editor:ship.point.menu'), covers: ({ code }) => code === 'menu-missing' },
  listPoint('items', msg('hud-editor:ship.point.items')),
  listPoint('bottles', msg('hud-editor:ship.point.bottles')),
  listPoint('medallions', msg('hud-editor:ship.point.medallions')),
  {
    id: 'close',
    label: msg('hud-editor:ship.point.close'),
    inMenu: true,
    covers: ({ code }) => code === 'close-hint-missing',
  },
];

const NOTICE_NAMES: Readonly<Record<HudNoticeKind, Message>> = {
  item: msg('hud-editor:ship.notice.item'),
  check: msg('hud-editor:ship.notice.check'),
  connection: msg('hud-editor:ship.notice.connection'),
  place: msg('hud-editor:ship.notice.place'),
};

const ADDED_SCREENS: Readonly<Record<AddedSlot, string>> = { notices: 'notices.node', menu: 'menu.shell' };

export { ADDED_SCREENS, LIST_MARK, NOTICE_NAMES, PLACE_MARK, SHIP_POINTS, SOUND_POINT };
