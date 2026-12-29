/* @layer shared-together @kind logic */
import { sheetHash } from './sheet-hash';
import type { SheetBook } from './sheets.type';

const MAX_SHEETS = 32;
const ASK_AGAIN_MS = 4000;

/** The sheets of everybody met so far, by hash. Each is asked for once, and only an asked one is kept. */
const createSheetBook = (): SheetBook => {
  const sheets = new Map<string, Uint8Array<ArrayBuffer>>();
  const askedAt = new Map<string, number>();

  return {
    find: (hash) => sheets.get(hash) ?? null,
    shouldAsk: (hash, now) => {
      if (sheets.has(hash) || now - (askedAt.get(hash) ?? -Infinity) < ASK_AGAIN_MS) return false;
      askedAt.set(hash, now);
      return true;
    },
    keep: (sheet) => {
      const hash = sheetHash(sheet);
      if (!askedAt.has(hash) || sheets.size >= MAX_SHEETS) return;
      sheets.set(hash, sheet);
      askedAt.delete(hash);
    },
  };
};

export { createSheetBook };
