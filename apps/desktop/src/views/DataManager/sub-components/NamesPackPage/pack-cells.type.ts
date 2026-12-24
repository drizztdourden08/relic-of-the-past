/* @layer renderer-components @kind types */
import type { GlyphReader, MENU_FORM, NamePack } from '@rotp/languages';

type PackCell = { key: string; language: string; form?: typeof MENU_FORM; text: string };

type PackCellDrafts = Readonly<Record<string, PackCell>>;

type PackReaders = Readonly<Record<string, GlyphReader>>;

type KeptPack = { pack: NamePack | null; drafts: PackCellDrafts };

type OpenPack = KeptPack & { saved: NamePack | null };

type CellPlace = Omit<PackCell, 'text'>;

type CellIssue = { id: string; key: string; text: string; waiting: boolean };

type PackCells = {
  issues: CellIssue[];
  marked: ReadonlySet<string>;
  draftOf: (place: CellPlace) => string | null;
  issueOf: (place: CellPlace) => string | null;
  write: (cell: PackCell) => void;
};

export type { CellIssue, CellPlace, KeptPack, OpenPack, PackCell, PackCellDrafts, PackCells, PackReaders };
