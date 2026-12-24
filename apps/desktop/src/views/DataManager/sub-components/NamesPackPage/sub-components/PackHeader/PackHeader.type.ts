/* @layer renderer-components @kind types */
import type { NamePack } from '@rotp/languages';
import type { MetaField, PackDraft, PackEdit } from '../../NamesPackPage.type';
import type { CellIssue } from '../../pack-cells.type';

type PackHeaderProps = {
  draft: PackDraft;
  pack: NamePack;
  issues: CellIssue[];
  readOnly: boolean;
  builtin: boolean;
  onCopy: (pack: NamePack) => void;
};

type PackActionsProps = {
  draft: PackDraft;
  packId: string;
  readOnly: boolean;
  reason: string | null;
};

type PackMetaFormProps = {
  pack: NamePack;
  readOnly: boolean;
  onChange: (edit: PackEdit) => void;
};

type PackMetaFieldProps = PackMetaFormProps & { field: MetaField };

type PackNoticeProps = {
  pack: NamePack;
  builtin: boolean;
  onCopy: (pack: NamePack) => void;
};

type PackUsersProps = { packId: string };

type StatusTone = 'success' | 'warning' | 'danger' | 'neutral' | 'info';

type PackStatus = { tone: StatusTone; text: string };

type PackStatusFacts = {
  draft: PackDraft;
  reason: string | null;
  exportStatus: string | null;
  readOnly: boolean;
};

export type {
  PackActionsProps, PackHeaderProps, PackMetaFieldProps, PackMetaFormProps, PackNoticeProps, PackStatus,
  PackStatusFacts, PackUsersProps,
};
