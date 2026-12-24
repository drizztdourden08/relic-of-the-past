/* @layer renderer-components @kind types */
import type { LanguageSetSummary } from '@rotp/languages';
import type { NamesPackListProps } from './NamesPackList.type';

type NamesPackPaneProps = Omit<NamesPackListProps, 'canPackage' | 'onPackage' | 'onFromPatch'> & {
  sets: LanguageSetSummary[];
  selectedSet: string | null;
  onSaved: (id: string) => void;
};

export type { NamesPackPaneProps };
