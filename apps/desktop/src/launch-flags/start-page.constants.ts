/* @layer renderer-lib @kind constants */
const START_PAGE_ROUTES: Readonly<Record<string, string>> = {
  controls: 'game/controls',
  'settings-gameplay': 'game/gameplay',
  notifications: 'game/notifications',
  randomizer: 'randomizer/options',
  'msu-studio': 'data/msu',
  'sprite-studio': 'data/characters',
  'language-studio': 'data/languages',
  hookshop: 'store',
  'data-inspector': 'data-inspector',
};

export { START_PAGE_ROUTES };
