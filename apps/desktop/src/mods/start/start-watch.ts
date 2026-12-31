/* @layer renderer-app @kind logic */
import { platformFiles } from '@app/storage/platform-files';
import { useModsStore } from '@app/stores/mods-store';
import { MODS_START_NOTE } from './start-note.constants';
import { GOOD_AFTER_MS } from './start-watch.constants';
import type { StartNote } from './start-watch.type';

let timer: ReturnType<typeof setTimeout> | undefined;
let last: StartNote | null = null;

const versioned = (id: string): string => {
  const one = useModsStore.getState().found.find((read) => read.id === id);
  return one?.ok === true ? `${id}@${one.mod.manifest.version}` : id;
};

const read = async (): Promise<StartNote> => {
  const text = await platformFiles().readText(MODS_START_NOTE).catch(() => null);
  const none: StartNote = { open: false, mods: [], good: [] };
  try {
    return text === null ? none : { ...none, ...JSON.parse(text) as Partial<StartNote> };
  } catch {
    return none;
  }
};

const write = async (note: StartNote): Promise<void> => {
  last = note;
  await platformFiles().mkdir('config');
  await platformFiles().writeText(MODS_START_NOTE, JSON.stringify(note));
};

const end = async (): Promise<void> => {
  clearTimeout(timer);
  if (last?.open === true) await write({ open: false, mods: last.mods, good: last.mods });
};

const startWatch = {
  crashed: async (): Promise<string[] | null> => {
    if (last !== null) return null;
    const { open, mods, good } = await read();
    last = { open: false, mods, good };
    if (!open) return null;
    await write(last);
    return mods.filter((one) => !good.includes(one)).map((one) => one.split('@')[0] ?? one);
  },
  begin: async (ids: readonly string[]): Promise<void> => {
    clearTimeout(timer);
    await write({ open: true, mods: ids.map(versioned), good: last?.good ?? [] });
    timer = setTimeout(() => { void end(); }, GOOD_AFTER_MS);
  },
  end,
};

export { startWatch };
