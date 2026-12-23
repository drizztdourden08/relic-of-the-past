/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';

const memoryFiles = (): FileStore => {
  const held = new Map<string, Uint8Array>();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const under = (dir: string): string[] => [...held.keys()].filter((path) => path.startsWith(`${dir}/`));

  return {
    readBytes: async (path) => held.get(path) ?? null,
    readText: async (path) => {
      const bytes = held.get(path);
      return bytes ? decoder.decode(bytes) : null;
    },
    writeBytes: async (path, data) => { held.set(path, data); },
    writeText: async (path, data) => { held.set(path, encoder.encode(data)); },
    list: async (dir) => [...new Set(under(dir).map((path) => path.slice(dir.length + 1).split('/')[0] ?? ''))].sort(),
    remove: async (path) => {
      held.delete(path);
      for (const child of under(path)) held.delete(child);
    },
    exists: async (path) => held.has(path) || under(path).length > 0,
    mkdir: async () => undefined,
    stat: async (path) => {
      const bytes = held.get(path);
      if (bytes) return { bytes: bytes.length, isDirectory: false, mtimeMs: 0 };
      return under(path).length > 0 ? { bytes: 0, isDirectory: true, mtimeMs: 0 } : null;
    },
  };
};

export { memoryFiles };
