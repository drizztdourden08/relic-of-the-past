/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';

const memoryFiles = (): FileStore => {
  const held = new Map<string, Uint8Array>();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const under = (dir: string): string[] => [...held.keys()].filter((path) => path.startsWith(`${dir}/`));

  return {
    readBytes: (path) => Promise.resolve(held.get(path) ?? null),
    readText: (path) => {
      const bytes = held.get(path);
      return Promise.resolve(bytes ? decoder.decode(bytes) : null);
    },
    writeBytes: (path, data) => {
      held.set(path, data);
      return Promise.resolve();
    },
    writeText: (path, data) => {
      held.set(path, encoder.encode(data));
      return Promise.resolve();
    },
    list: (dir) => Promise.resolve([...new Set(under(dir).map((path) => path.slice(dir.length + 1).split('/')[0] ?? ''))].sort()),
    remove: (path) => {
      held.delete(path);
      for (const child of under(path)) held.delete(child);
      return Promise.resolve();
    },
    exists: (path) => Promise.resolve(held.has(path) || under(path).length > 0),
    mkdir: () => Promise.resolve(),
    stat: (path) => {
      const bytes = held.get(path);
      if (bytes) return Promise.resolve({ bytes: bytes.length, isDirectory: false, mtimeMs: 0 });
      return Promise.resolve(under(path).length > 0 ? { bytes: 0, isDirectory: true, mtimeMs: 0 } : null);
    },
  };
};

export { memoryFiles };
