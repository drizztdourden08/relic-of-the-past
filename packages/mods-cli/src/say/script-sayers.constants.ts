/* @layer packages @kind constants */
import type { NameKind } from '@rotp/mods';
import type { Said, Sayers } from './said.type';

const NAME_PLACES: Readonly<Record<NameKind, Said>> = {
  setting: { wrong: 'mod.json has no setting', write: 'the "key" of a row under adds.settings.' },
  value: { wrong: 'mod.json has no value', write: 'a name under adds.values, or add it there with its first value.' },
  page: { wrong: 'mod.json has no page', write: 'the "id" of a page under adds.pages.' },
  message: { wrong: 'No rule tells the message', write: 'the name that rules.js gives to tell(name, value).' },
  line: { wrong: 'lines/en.json has no line', write: 'the line into lines/en.json, and "en" into "lines" of mod.json.' },
  room: { wrong: 'The mod has no new room', write: 'a name under "rooms" of mod.json whose file begins with "like".' },
  person: { wrong: 'mod.json has no person', write: 'a name under "people" of mod.json.' },
  item: { wrong: 'mod.json has no item', write: 'a name under "items" of mod.json, or the number of an item of the game without quotes.' },
  text: { wrong: 'texts/en.json has no text', write: 'the text into texts/en.json, and "en" into "texts" of mod.json.' },
};

const SCRIPT_SAYERS: Sayers<'script-syntax' | 'script-import' | 'script-export' | 'page-uses-app' | 'app-uses-page' | 'net-not-asked' | 'action-not-heard' | 'web-closed' | 'unknown-call' | 'unknown-key'> = {
  'script-syntax': ({ detail }) => ({ wrong: detail, write: 'JavaScript of the year 2023. TypeScript has to be turned into JavaScript first.' }),
  'script-import': ({ detail }) => ({ wrong: `The script takes "${detail}" from another file, and a script of a mod is alone in its box.`, write: 'everything into this one file.' }),
  'script-export': ({ detail }) => ({ wrong: `The script does not export "${detail}".`, write: detail === 'start' ? 'export const start = async (app) => { ... };' : 'export const draw = (page) => { ... };' }),
  'page-uses-app': () => ({ wrong: 'A page has no "app".', write: 'page.send(value) here, and app.pages.on("<id of the page>", run) in app.js.' }),
  'app-uses-page': ({ detail }) => ({ wrong: `app.js runs without a page, so there is no "${detail}".`, write: 'draw in the script of a page, and send it what to show with app.pages.send.' }),
  'net-not-asked': ({ detail }) => ({ wrong: `mod.json does not ask for ${detail}.`, write: `"access": [{ "kind": "net", "hosts": ["${detail.replace(/^https?:\/\//, '')}"], "why": "..." }]. Only https works.` }),
  'unknown-call': ({ detail }) => ({ wrong: `There is no call ${detail}.`, write: 'a call from "rotp-mod guide app-js", "pages" or "calls". Large and small letters count.' }),
  'unknown-key': ({ what, detail }) => ({ wrong: `${NAME_PLACES[what].wrong} "${detail}".`, write: NAME_PLACES[what].write }),
  'web-closed': ({ detail }) => ({ wrong: `"${detail}" is closed in a mod.`, write: 'app.net.fetch in app.js to go online, app.store in app.js to keep something.' }),
  'action-not-heard': ({ detail }) => ({ wrong: `Nothing in app.js answers the command "${detail}".`, write: `app.actions.on('${detail}', () => { ... }), or "opens" in mod.json.` }),
};

export { SCRIPT_SAYERS };
