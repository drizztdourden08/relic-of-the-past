/* @layer renderer-components @kind types */
import type { Dispatch, SetStateAction } from 'react';
import type { LanguageSet, LanguageSetSummary, PackScope } from '@rotp/languages';

interface PackageNamesDialogProps {
  open: boolean;
  sets: LanguageSetSummary[];
  initialSetId: string | null;
  onClose: () => void;
  onSaved: (id: string) => void;
}

type PackageNamesParams = Pick<PackageNamesDialogProps, 'open' | 'initialSetId' | 'onSaved'>;

type PackageSourcesParams = {
  open: boolean;
  setId: string | null;
  setTitle: Dispatch<SetStateAction<string>>;
};

type PackageState = {
  setId: string | null;
  set: LanguageSet | null;
  title: string;
  count: number;
  all: number;
};

type PackDraft = { title: string; scope: PackScope; includeOwn: boolean; extraSets: readonly LanguageSet[] };

export type { PackDraft, PackageNamesDialogProps, PackageNamesParams, PackageSourcesParams, PackageState };
