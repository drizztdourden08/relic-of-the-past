/* @layer renderer-components @kind types */
import type { GlossaryTerm, GlyphMetrics, GlyphSheet } from '@rotp/languages';
import type { useNamesView } from '../../behavior/useNamesView';

type NamesView = ReturnType<typeof useNamesView>;

type PreviewFont = {
  terms: GlossaryTerm[];
  metrics: GlyphMetrics | null;
  sheet: GlyphSheet | null;
};

type NamesPaneProps = PreviewFont & {
  view: NamesView;
  readOnly: boolean;
};

type NameEditorPaneProps = PreviewFont & Pick<NamesView, 'name' | 'preview' | 'uses' | 'found'> & {
  readOnly: boolean;
  onBack: () => void;
};

type NameEditorActionsProps = Pick<NamesView, 'name'> & {
  used: boolean;
};

type AddNameFormProps = {
  keyState: NamesView['list']['keyState'];
  onCreate: (key: string, text: string) => void;
  onCancel: () => void;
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
  AddNameFormProps, ChangeNoticeProps, ConversionReviewProps, IssuesPaneProps, NameEditorActionsProps,
  NameEditorPaneProps, NamesPaneProps, NamesView, UndoQuestionProps,
};
