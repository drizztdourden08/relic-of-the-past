/* @layer shared-hud @kind constants */
import type { HudVariableDef } from './variables.type';

const ENTRY_TEXTS = [
  { name: 'name', note: { key: 'hud:text.name.note' } },
  { name: 'text', note: { key: 'hud:text.text.note' } },
  { name: 'picture', note: { key: 'hud:text.picture.note' } },
  { name: 'group', note: { key: 'hud:text.group.note' } },
  { name: 'missing', note: { key: 'hud:text.missing.note' } },
] as const;

const SORTED_LISTS = ['tools', 'items', 'bottles', 'medallions'] as const;

const textsOf = (subject: string): readonly HudVariableDef[] =>
  ENTRY_TEXTS.map(({ name, note }) => ({ name: `${subject}.${name}`, note }));

const HUD_ENTRY_TEXTS: readonly HudVariableDef[] = [
  ...textsOf('item'),
  { name: 'item.button', note: { key: 'hud:text.button.note' } },
];

const HUD_MENU_TEXTS: readonly HudVariableDef[] = [
  ...textsOf('focus'),
  ...textsOf('picked'),
  { name: 'page.title', note: { key: 'hud:text.page-title.note' } },
  { name: 'slot.name', note: { key: 'hud:text.slot-name.note' } },
  { name: 'sort.name', note: { key: 'hud:text.sort-name.note' } },
  ...SORTED_LISTS.map((list) => ({
    name: `sort.${list}`, note: { key: 'hud:text.sort-of-list.note', values: { name: list } } as const,
  })),
  { name: 'dungeon_name', note: { key: 'hud:text.dungeon-name.note' } },
  { name: 'floor_name', note: { key: 'hud:text.floor-name.note' } },
  { name: 'file.name', note: { key: 'hud:text.file-name.note' } },
  { name: 'target.name', note: { key: 'hud:text.target-name.note' } },
  { name: 'fairy.up', note: { key: 'hud:text.fairy.note' } },
  { name: 'fairy.down', note: { key: 'hud:text.fairy.note' } },
];

const HUD_NOTICE_TEXTS: readonly HudVariableDef[] = [
  { name: 'title', note: { key: 'hud:text.notice-title.note' } },
  { name: 'detail', note: { key: 'hud:text.notice-detail.note' } },
  { name: 'picture', note: { key: 'hud:text.picture.note' } },
];

const HUD_PLAY_TEXTS: readonly HudVariableDef[] = [
  { name: 'place_name', note: { key: 'hud:text.place-name.note' } },
];

export { HUD_ENTRY_TEXTS, HUD_MENU_TEXTS, HUD_NOTICE_TEXTS, HUD_PLAY_TEXTS };
