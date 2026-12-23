/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { glyphReaderFor } from '@rotp/languages';
import {
  useConversion, useIssueRows, useNameEditor, useNamePreview, useNameUses, useNamesInText, useNamesTab, useSetIssues,
  useSetSnapshot,
} from './names';
import type { NamesViewParams } from './names-view.type';

const useNamesView = (params: NamesViewParams) => {
  const { editor, dialogue, metrics } = params;
  const { set, names, terms, issues, apply } = editor;
  const base = set?.base ?? null;
  const reader = useMemo(() => (base === null ? null : glyphReaderFor(base, metrics)), [base, metrics]);
  const uses = useNameUses(dialogue);
  const found = useNamesInText(set);
  const check = useSetIssues({ set, names, metrics, terms, issues });
  const snapshot = useSetSnapshot(set, apply);
  const list = useNamesTab({ names, uses, problems: check.problems, found, apply });
  const name = useNameEditor({ nameKey: list.selectedKey, names, reader, apply, snapshot });
  const preview = useNamePreview({ nameKey: list.selectedKey, dialogue, uses, names, metrics, terms });
  const conversion = useConversion({ set, names, snapshot });
  const report = useIssueRows(issues, check.fits, names);

  return { uses, found, check, snapshot, list, name, preview, conversion, report };
};

export { useNamesView };
