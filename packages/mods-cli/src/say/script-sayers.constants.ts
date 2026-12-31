/* @layer packages @kind constants */
import type { Sayers } from './said.type';

const SCRIPT_SAYERS: Sayers<'script-syntax' | 'script-import' | 'script-export' | 'page-uses-app' | 'app-uses-page' | 'net-not-asked' | 'action-not-heard' | 'web-closed'> = {
  'script-syntax': ({ detail }) => ({ wrong: detail, write: 'JavaScript of the year 2023. TypeScript has to be turned into JavaScript first.' }),
  'script-import': ({ detail }) => ({ wrong: `The script takes "${detail}" from another file, and a script of a mod is alone in its box.`, write: 'everything into this one file.' }),
  'script-export': ({ detail }) => ({ wrong: `The script does not export "${detail}".`, write: detail === 'start' ? 'export const start = async (app) => { ... };' : 'export const draw = (page) => { ... };' }),
  'page-uses-app': () => ({ wrong: 'A page has no "app".', write: 'page.send(value) here, and app.pages.on("<id of the page>", run) in app.js.' }),
  'app-uses-page': ({ detail }) => ({ wrong: `app.js runs without a page, so there is no "${detail}".`, write: 'draw in the script of a page, and send it what to show with app.pages.send.' }),
  'net-not-asked': ({ detail }) => ({ wrong: `mod.json does not ask for ${detail}.`, write: `"access": [{ "kind": "net", "hosts": ["${detail.replace(/^https?:\/\//, '')}"], "why": "..." }]. Only https works.` }),
  'web-closed': ({ detail }) => ({ wrong: `"${detail}" is closed in a mod.`, write: 'app.net.fetch in app.js to go online, app.store in app.js to keep something.' }),
  'action-not-heard': ({ detail }) => ({ wrong: `Nothing in app.js answers the command "${detail}".`, write: `app.actions.on('${detail}', () => { ... }), or "opens" in mod.json.` }),
};

export { SCRIPT_SAYERS };
