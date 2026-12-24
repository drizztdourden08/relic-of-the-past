/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { LanguageSetSummary, NamePack } from '@rotp/languages';
import { withCellText } from '../edits/with-cell-text';
import { LABEL_CELL, NO_READERS } from '../NamesPackPage.constants';
import type { PackDraft } from '../NamesPackPage.type';
import type { CellPlace, PackCell, PackCells } from '../pack-cells.type';
import { cellIdOf } from './cell-id-of';
import { cellReaderOf } from './cell-reader-of';
import { isBlankText } from './is-blank-text';
import { isOriginalText } from './is-original-text';
import { useCellIssues } from './useCellIssues';
import { useNameCheck } from './useNameCheck';
import { usePackReaders } from './usePackReaders';

const usePackCells = (pack: NamePack, sets: LanguageSetSummary[], draft: PackDraft): PackCells => {
  const { drafts, change, keep, drop } = draft;
  const t = useT();
  const check = useNameCheck();
  const { languages } = pack;
  const readers = usePackReaders(languages, sets);

  const reasonOf = useCallback((cell: PackCell): string | null => {
    const { language, text } = cell;
    if (language === LABEL_CELL) return check(text);
    if (text === '') return null;
    if (isBlankText(text)) return t('language-names:issue.blank');
    return isOriginalText(cell, languages) ? null : check(text, cellReaderOf(cell, readers));
  }, [t, check, languages, readers]);
  const write = useCallback((cell: PackCell) => {
    if (reasonOf(cell) !== null) {
      keep(cell);
      return;
    }
    change((from) => withCellText(from, cell));
    drop(cellIdOf(cell));
  }, [reasonOf, change, keep, drop]);

  useEffect(() => {
    if (readers === NO_READERS) return;
    Object.values(drafts).filter((cell) => reasonOf(cell) === null).forEach(write);
  }, [readers, drafts, reasonOf, write]);

  const issues = useCellIssues(pack, drafts, reasonOf);
  const texts = useMemo(() => new Map(issues.map(({ id, text }) => [id, text])), [issues]);
  const marked = useMemo(() => new Set(issues.map(({ key }) => key)), [issues]);
  const draftOf = useCallback((place: CellPlace) => drafts[cellIdOf(place)]?.text ?? null, [drafts]);
  const issueOf = useCallback((place: CellPlace) => texts.get(cellIdOf(place)) ?? null, [texts]);

  return useMemo(() => ({ issues, marked, draftOf, issueOf, write }), [issues, marked, draftOf, issueOf, write]);
};

export { usePackCells };
