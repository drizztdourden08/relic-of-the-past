/* @layer shared-together @kind logic */
import { sheetHash } from './sheet-hash';
import { ASK_AGAIN_MS, MAX_SHEETS } from './sheets.constants';
import type { SheetBook } from './sheets.type';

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
