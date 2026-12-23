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

type NameEditorPaneProps = PreviewFont & Pick<NamesView, 'name' | 'preview' | 'uses'> & {
  readOnly: boolean;
  onBack: () => void;
};

type NewNameFormProps = {
  keyState: NamesView['list']['keyState'];
  onCreate: (key: string, text: string) => void;
  onCancel: () => void;
};

type ChangeNoticeProps = Pick<NamesView, 'snapshot'> & {
  outcome: NamesView['conversion']['outcome'];
};

type ConversionReviewProps = {
  conversion: NamesView['conversion'];
};

type IssuesPaneProps = Pick<NamesView, 'check' | 'report'> & {
  onOpen: (entryId: number) => void;
};

export type {
  ChangeNoticeProps, ConversionReviewProps, IssuesPaneProps, NameEditorPaneProps, NamesPaneProps,
  NamesView, NewNameFormProps,
};
