/* @layer renderer-components @kind types */
import type { LanguageSetSummary, NameCategory, NamePack, NamePackSummary, PackLanguage } from '@rotp/languages';
import type { CellIssue, PackCell, PackCellDrafts, PackCells } from './behavior/pack-cells.type';

type MetaField = 'title' | 'author' | 'version' | 'description';

type MetaIssue = 'empty' | 'too-long';

type PackEdit = (pack: NamePack) => NamePack;

type PackRow = {
  key: string;
  label: string;
  category: NameCategory;
  custom: boolean;
  values: Record<string, string>;
  menus: Record<string, string> | null;
};

type PackDraft = {
  pack: NamePack | null;
  drafts: PackCellDrafts;
  loading: boolean;
  dirty: boolean;
  waiting: boolean;
  unkept: boolean;
  saving: boolean;
  error: string | null;
  change: (edit: PackEdit) => void;
  keep: (cell: PackCell) => void;
  drop: (cellId: string) => void;
  undo: () => void;
  save: () => Promise<boolean>;
};

type PackDraftParams = {
  packId: string;
  revision: number;
  onSaved: () => Promise<void>;
};

type FlushState = {
  saved: NamePack | null;
  pack: NamePack | null;
  drafts: PackCellDrafts;
  onSaved: () => Promise<void>;
};

type DefaultOf = (language: PackLanguage, name: string) => string;

type PackForm = 'none' | 'name' | 'language';

type NamesPackPageProps = {
  packId: string;
  revision: number;
  packs: NamePackSummary[];
  sets: LanguageSetSummary[];
  installed: boolean;
  onSaved: () => Promise<void>;
  onCopy: (pack: NamePack) => void;
  onSetCreated: () => Promise<void>;
};

type PackSheetProps = Omit<NamesPackPageProps, 'revision' | 'onSaved'> & { draft: PackDraft; pack: NamePack };

type PackIssuesProps = { issues: CellIssue[] };

type PackNamesPaneProps = {
  pack: NamePack;
  sets: LanguageSetSummary[];
  cells: PackCells;
  readOnly: boolean;
  onChange: (edit: PackEdit) => void;
};

export type {
  DefaultOf, FlushState, MetaField, MetaIssue, NamesPackPageProps, PackDraft, PackDraftParams, PackEdit, PackForm,
  PackIssuesProps, PackNamesPaneProps, PackRow, PackSheetProps,
};
