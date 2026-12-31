/* @layer packages @kind constants */
import { MOD_APP_LIMITS, MOD_NET_LIMITS } from '@rotp/mods/reference';
import type { MOD_APP_CALLS } from '@rotp/mods/reference';
import type { CallEntries } from './call-entry.type';

const MEGABYTE = 1024 * 1024;

const APP_CALLS: CallEntries<(typeof MOD_APP_CALLS)[number]> = {
  dataVersion: { signature: 'readonly dataVersion: string | null;', about: 'The version of the mod that last wrote its storage or its settings in this profile. `null` when nothing was written yet. Use it to bring old data into a new shape.' },
  'settings.get': { signature: 'get(key: string): string | number | boolean;', about: 'The value of a setting of this mod now. `key` stands in `adds.settings`.' },
  'settings.on': { signature: 'on(key: string, run: (value: string | number | boolean) => void): void;', about: 'Calls `run` each time the player changes the setting. `app.settings.get` gives the new value by then. It is not called at the start.' },
  'store.get': { signature: 'get(key: string): Promise<any>;', about: 'A value you stored in this profile, or `null`.' },
  'store.set': { signature: 'set(key: string, value: unknown): Promise<void>;', about: `Stores a value for this profile. It has to be plain data that JSON can hold. Calls keep their order. Each one writes a file, so do not call it more than once a second. All values of a mod together: ${MOD_APP_LIMITS.storeBytes / MEGABYTE} MB at most.` },
  'pages.send': { signature: 'send(page: string, value: unknown): Promise<void>;', about: 'Sends plain data to a page or window of this mod. The app keeps the last value until the mod stops, so a page that opens later gets it too.' },
  'pages.on': { signature: 'on(page: string, run: (value: any) => void): void;', about: 'Calls `run` with each value the page sends with `page.send`.' },
  'pages.open': { signature: 'open(page: string): Promise<void>;', about: 'Opens a page or window of this mod.' },
  'rules.on': { signature: 'on(name: string, run: (value: any) => void): void;', about: 'Calls `run` with each value your rules send with `tell(name, value)`.' },
  'net.fetch': { signature: 'fetch(address: string, options?: { method?: string; headers?: Record<string, string>; body?: string | Uint8Array | object }): Promise<NetAnswer>;', about: `Asks a web address. Only \`https\`, only hosts from \`access\`, no port and no number as a host. At most ${MOD_NET_LIMITS.atOnce} requests at once, ${MOD_NET_LIMITS.requestBytes / MEGABYTE} MB out, ${MOD_NET_LIMITS.responseBytes / MEGABYTE} MB back, ${MOD_NET_LIMITS.answerMs / 1000} seconds. A refused or failed request rejects the promise. A status such as 404 does not.` },
  'hud.set': { signature: 'set(name: string, value: string | number): Promise<void>;', about: `Changes a value from \`adds.values\`. A number stays a number and a text stays a text. A text is cut after ${MOD_APP_LIMITS.hudTextLetters} letters.` },
  'actions.on': { signature: 'on(id: string, run: () => void): void;', about: 'Calls `run` when the player runs a command from `adds.actions` that has no `opens`.' },
  notify: { signature: 'notify(text: string): Promise<void>;', about: `Shows a short notice with the name of the mod in front. One every ${MOD_APP_LIMITS.noticeEveryMs / 1000} seconds, others in between are dropped. Cut after ${MOD_APP_LIMITS.noticeLetters} letters.` },
  text: { signature: 'text(key: string, values?: Record<string, string | number>): string;', about: 'A text in the language of the player, else in English, else the key itself. `{name}` inside the text is replaced by `values.name`.' },
  log: { signature: 'log(...facts: unknown[]): Promise<void>;', about: `Writes a line to the log of the app. Cut after ${MOD_APP_LIMITS.logLetters} letters.` },
};

const NET_ANSWER = `interface NetAnswer {
  /** The address that answered, after redirects. */
  url: string;
  status: number;
  /** true for a status from 200 to 299. */
  ok: boolean;
  /** Names in small letters. */
  headers: Record<string, string>;
  bytes: Uint8Array;
  text(): string;
  json(): any;
}`;

export { APP_CALLS, NET_ANSWER };
