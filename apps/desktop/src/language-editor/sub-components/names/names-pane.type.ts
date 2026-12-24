/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { NameFitTone } from '@rotp/design/packs';
import type { GlossaryTerm, GlyphMetrics, GlyphSheet } from '@rotp/languages';
import type { useNamesView } from '../../behavior/useNamesView';

type NamesView = ReturnType<typeof useNamesView>;

type PreviewFont = {
  terms: GlossaryTerm[];
  metrics: GlyphMetrics | null;
  sheet: GlyphSheet | null;
};

type MenuPreview = {
  menuLines: string[] | null;
  menuStatus: string | null;
  menuTone: NameFitTone;
};

type NamesPaneProps = PreviewFont & {
  view: NamesView;
  readOnly: boolean;
};

type NameEditorPaneProps = NamesPaneProps & { showUnlinked: boolean };

type NameEditorHeadProps = {
  label: string;
  nameKey: string;
  onClose: () => void;
};

type NameEditorActionsProps = Pick<NamesView, 'name'> & {
  label: string;
  used: boolean;
};

type NamesToolbarProps = Pick<NamesView, 'list'> & {
  readOnly: boolean;
  onNew: () => void;
  onConvert: () => void;
};

type PackSelectProps = Pick<NamesView, 'pack'>;

type LinkNoticeProps = {
  children: ReactNode;
  readOnly: boolean;
  onConvert: () => void;
};

type ChangeNoticeProps = Pick<NamesView, 'snapshot'> & {
  outcome: NamesView['conversion']['outcome'];
};

type UndoQuestionProps = Pick<NamesView, 'snapshot'>;

type ConversionReviewProps = {
  conversion: NamesView['conversion'];
};

type IssuesPaneProps = Pick<NamesView, 'check' | 'report'> & {
  onOpen: (entryId: number) => void;
};

export type {
  MenuPreview, ChangeNoticeProps, ConversionReviewProps, IssuesPaneProps, LinkNoticeProps, NameEditorActionsProps,
  NameEditorHeadProps, NameEditorPaneProps, NamesPaneProps, NamesToolbarProps, NamesView, PackSelectProps,
  UndoQuestionProps,
};
