/* @layer packages @kind constants */
import type { MOD_PAGE_CALLS } from '@rotp/mods/reference';
import type { CallEntries } from './call-entry.type';

const PAGE_CALLS: CallEntries<(typeof MOD_PAGE_CALLS)[number]> = {
  root: { signature: 'readonly root: HTMLElement;', about: 'The empty element of the page. Put everything you draw into it.' },
  text: { signature: 'text(key: string, values?: Record<string, string | number>): string;', about: 'A text in the language of the player. The same as `app.text`.' },
  on: { signature: 'on(run: (value: any) => void): void;', about: 'Calls `run` with each value `app.pages.send` sends to this page. A value sent before the page opened comes at once.' },
  send: { signature: 'send(value: unknown): void;', about: 'Sends plain data to `app.pages.on` in `app.js`.' },
};

export { PAGE_CALLS };
