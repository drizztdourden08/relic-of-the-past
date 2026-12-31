/* @layer renderer-app @kind logic */
import { toast } from '@drizztdourden08/brock-react';
import type { FoundMod } from '@rotp/mods';
import { log } from '@app/log-bus';
import { useModsStore } from '@app/stores/mods-store';
import { LOG_MAX, NOTICE_EVERY_MS, NOTICE_MAX, STORE_MAX_BYTES } from './answer-app.constants';
import type { Method } from './answer-app.type';
import { fetchFromApp } from './fetch-from-app';
import { modPageId } from './mod-page-id';
import { openModPage } from './open-mod-page';
import { runningMods } from './running-mods';
import { saveModRecord } from './save-mod-record';
import { setHudValue } from './set-hud-value';

const nameIn = (value: unknown): string => {
  if (typeof value !== 'string' || value === '') throw new Error('The first value must be a name.');
  return value;
};

const answerApp = (mod: FoundMod): ((method: string, args: readonly unknown[]) => Promise<unknown>) => {
  const { id, manifest } = mod;
  let noticedAt = -NOTICE_EVERY_MS;

  const dataOf = (): Record<string, unknown> => runningMods.get(id)?.record.data ?? {};

  const storeSet = async (key: string, value: unknown): Promise<void> => {
    const data = dataOf();
    const size = JSON.stringify({ ...data, [key]: value }).length;
    if (size > STORE_MAX_BYTES) throw new Error('This mod may keep 50 MB at most.');
    data[key] = value;
    await saveModRecord(id);
  };

  const send = (pageId: string, value: unknown): void => {
    if (!manifest.adds.pages.some((page) => page.id === pageId)) throw new Error(`mod.json has no page "${pageId}".`);
    useModsStore.setState(({ sent }) => ({ sent: { ...sent, [modPageId(id, pageId)]: value } }));
  };

  const notify = (text: string): void => {
    if (performance.now() - noticedAt < NOTICE_EVERY_MS) return;
    noticedAt = performance.now();
    toast(`${manifest.name}: ${text.slice(0, NOTICE_MAX)}`);
  };

  const methods: ReadonlyMap<string, Method> = new Map<string, Method>([
    ['store.get', (key) => dataOf()[nameIn(key)] ?? null],
    ['store.set', (key, value) => storeSet(nameIn(key), value)],
    ['pages.send', (pageId, value) => send(nameIn(pageId), value)],
    ['pages.open', (pageId) => openModPage(mod, nameIn(pageId))],
    ['hud.set', (name, value) => setHudValue(mod, nameIn(name), value)],
    ['net.fetch', (address, options) => fetchFromApp(id, address, options)],
    ['notify', (text) => notify(String(text))],
    ['log', (text) => log.app(`[${id}] ${String(text).slice(0, LOG_MAX)}`)],
  ]);

  return async (method, args) => {
    const run = methods.get(method);
    if (run === undefined) throw new Error(`"${method}" is not part of this mod API.`);
    return await run(...args);
  };
};

export { answerApp };
