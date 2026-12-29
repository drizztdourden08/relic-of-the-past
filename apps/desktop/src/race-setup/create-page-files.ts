/* @layer renderer-lib @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { APP_STATE_FILE } from './race-setup.constants';
import type { FileAnswer, FileAsk, ReadVerb, SetupJob } from './race-setup.type';

const refuse = async (): Promise<never> => { throw new Error('the check of a race only reads'); };

const createPageFiles = (port: MessagePort): { files: (profileId: string) => FileStore; take: (answer: FileAnswer) => void } => {
  const waiting = new Map<number, (value: FileAnswer['value']) => void>();
  let last = 0;
  const ask = <V extends ReadVerb>(verb: V, path: string): ReturnType<FileStore[V]> => {
    last += 1;
    const id = last;
    return new Promise<FileAnswer['value']>((resolve) => {
      waiting.set(id, resolve);
      port.postMessage({ kind: 'ask', id, verb, path } satisfies FileAsk);
    }) as ReturnType<FileStore[V]>;
  };
  return {
    files: (profileId: SetupJob['profile']['id']) => ({
      readBytes: (path) => ask('readBytes', path),
      readText: async (path) => (path === APP_STATE_FILE ? JSON.stringify({ lastProfileId: profileId }) : ask('readText', path)),
      list: (dir) => ask('list', dir),
      exists: (path) => ask('exists', path),
      stat: (path) => ask('stat', path),
      writeBytes: refuse,
      writeText: refuse,
      remove: refuse,
      mkdir: refuse,
    }),
    take: ({ id, value }) => {
      waiting.get(id)?.(value);
      waiting.delete(id);
    },
  };
};

export { createPageFiles };
