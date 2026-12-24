/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { glyphReaderFor } from '@rotp/languages';
import { useLanguagePack } from './language-pack';
import {
  useConversion, useIssueRows, useNameDrafts, useNameEditor, useNameIssues, useNamePreview, useNameUses, useNamesInText,
  useNamesTab, useSetIssues, useSetSnapshot,
} from './names';
import type { NamesViewParams } from './names-view.type';

const useNamesView = (params: NamesViewParams) => {
  const { editor, dialogue, metrics } = params;
  const { set, names, terms, issues, apply } = editor;
  const base = set?.base ?? null;
  const reader = useMemo(() => (base === null ? null : glyphReaderFor(base, metrics)), [base, metrics]);
  const uses = useNameUses(dialogue);
  const found = useNamesInText(set);
  const drafts = useNameDrafts(set?.id ?? null);
  const nameIssues = useNameIssues({ drafts: drafts.drafts, names, reader });
  const check = useSetIssues({ set, names, metrics, terms, issues, nameIssues });
  const snapshot = useSetSnapshot(set, apply);
  const pack = useLanguagePack({ set, names });
  const list = useNamesTab({ names: pack.names, uses, problems: check.problems, found, apply });
  const name = useNameEditor({ nameKey: list.selectedKey, names: pack.names, reader, drafts, apply, snapshot });
  const preview = useNamePreview({ nameKey: list.selectedKey, dialogue, uses, names, metrics, terms });
  const conversion = useConversion({ set, names, snapshot });
  const report = useIssueRows(issues, check.fits, names);

  const waiting = Object.values(drafts.drafts).some(({ key }) => names.index.has(key));

  return { uses, found, reader, waiting, nameIssues, check, snapshot, pack, list, name, preview, conversion, report };
};

export { useNamesView };
