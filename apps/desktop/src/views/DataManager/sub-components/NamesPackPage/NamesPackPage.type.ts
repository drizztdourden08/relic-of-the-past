/* @layer renderer-components @kind types */
import type { LanguageSetSummary, NameCategory, NamePack, NamePackSummary, PackLanguage } from '@rotp/languages';

type MetaField = 'title' | 'author' | 'version' | 'description';

type MetaIssue = 'empty' | 'too-long';

type PackEdit = (pack: NamePack) => NamePack;

type PackRow = {
  key: string;
  label: string;
  category: NameCategory;
  custom: boolean;
  values: Record<string, string>;
};

type PackDraft = {
  pack: NamePack | null;
  loading: boolean;
  dirty: boolean;
  blocked: boolean;
  saving: boolean;
  error: string | null;
  change: (edit: PackEdit) => void;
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

type PackNamesPaneProps = {
  pack: NamePack;
  sets: LanguageSetSummary[];
  readOnly: boolean;
  onChange: (edit: PackEdit) => void;
};

export type {
  DefaultOf, FlushState, MetaField, MetaIssue, NamesPackPageProps, PackDraft, PackDraftParams, PackEdit, PackForm,
  PackNamesPaneProps, PackRow,
};
