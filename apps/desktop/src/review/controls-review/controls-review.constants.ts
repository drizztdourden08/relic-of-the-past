/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SidePanelSide } from '@drizztdourden08/tessera/composites';

const CONTROLS_HUB = 'game';
const CONTROLS_SECTION = 'controls';

const CONTROLS_TABS = [
  { id: 'vanilla', label: msg('profiles:controls.tabs.vanilla') },
  { id: 'modern', label: msg('profiles:controls.tabs.modern') },
  { id: 'shortcuts', label: msg('profiles:controls.tabs.shortcuts') },
  { id: 'cheats', label: msg('profiles:controls.tabs.cheats') },
  { id: 'options', label: msg('profiles:controls.tabs.options') },
] as const;

const ALL_TAB_IDS: readonly string[] = CONTROLS_TABS.map(({ id }) => id);

const NARROW_BOUNDS = { width: 600, height: 720 } as const;

const NARROW_PANES = ['input-profiles', 'bindings', 'devices'] as const;

const RECT_SLACK = 1;

const CONTROLS_LABELS = {
  newProfile: msg('profiles:controls.labels.new-profile'),
  profileName: msg('profiles:controls.labels.profile-name'),
  deleteProfile: msg('profiles:controls.labels.delete-profile'),
  deleteConfirm: msg('profiles:controls.labels.delete-confirm'),
} as const;

const CONTROLS_SELECTORS = {
  page: '.controls-settings',
  main: '.controls-settings__main',
  tabs: '.controls-settings__main .tabs',
  body: '.controls-settings__body',
  tab: '.controls-settings__main [role="tab"]',
  paneTabs: '.controls-settings > .tabs',
  paneTab: '.controls-settings > .tabs [role="tab"]',
  pane: (anchor: string) => `.controls-settings > [data-search-anchor="${anchor}"]`,
  panel: (side: SidePanelSide) => `.controls-settings__side--${side}`,
  toggle: '.pane-edge__toggle',
  labelledButton: 'button[aria-label]',
  labelledField: 'input[aria-label]',
  selectedRowButton: '.list-item-row--selected button[aria-label]',
  confirmDelete: '.dialog button',
} as const;

export { ALL_TAB_IDS, CONTROLS_HUB, CONTROLS_LABELS, CONTROLS_SECTION, CONTROLS_SELECTORS, CONTROLS_TABS, NARROW_BOUNDS, NARROW_PANES, RECT_SLACK };
