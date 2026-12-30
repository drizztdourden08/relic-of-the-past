/* @layer renderer-hooks @kind constants */
const OPTION_TAB_IDS = ['presets', 'world', 'goal', 'items', 'shops', 'dungeon', 'capacity', 'pond', 'enemies', 'minigames', 'tricks'] as const;

const LIST_TABS = ['world', 'goal', 'items', 'shops', 'dungeon', 'pond', 'enemies', 'minigames', 'tricks'] as const;

const EMPTY_COUNTS: Readonly<Record<(typeof OPTION_TAB_IDS)[number], number>> =
  Object.fromEntries(OPTION_TAB_IDS.map((tab) => [tab, 0])) as Readonly<Record<(typeof OPTION_TAB_IDS)[number], number>>;

export { EMPTY_COUNTS, LIST_TABS, OPTION_TAB_IDS };
