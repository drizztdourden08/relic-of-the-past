/* @layer electron-main @kind logic */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { getUserDataPath } from '@drizztdourden08/brock-electron/main';
import type { BuildListPorts } from '@rotp/build-code';
import { KEPT_LISTS_FILE, LIST_TIMEOUT_MS } from './build-code.constants';

const createListPorts = (): BuildListPorts => {
  const keptFile = getUserDataPath(...KEPT_LISTS_FILE);
  return {
    fetchText: async (url) => {
      const reply = await fetch(url, { signal: AbortSignal.timeout(LIST_TIMEOUT_MS) });
      if (!reply.ok) throw new Error(`${url} answered ${reply.status}`);
      return reply.text();
    },
    loadKept: () => readFile(keptFile, 'utf8').catch(() => null),
    saveKept: async (text) => {
      await mkdir(dirname(keptFile), { recursive: true });
      await writeFile(keptFile, text, 'utf8');
    },
  };
};

export { createListPorts };
