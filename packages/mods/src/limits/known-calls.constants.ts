/* @layer packages @kind constants */
const MOD_APP_CALLS = [
  'dataVersion', 'settings.get', 'settings.on', 'store.get', 'store.set', 'pages.send', 'pages.on', 'pages.open', 'rules.on', 'net.fetch', 'hud.set',
  'actions.on', 'notify', 'text', 'log',
] as const;

const MOD_PAGE_CALLS = ['root', 'text', 'on', 'send'] as const;

export { MOD_APP_CALLS, MOD_PAGE_CALLS };
