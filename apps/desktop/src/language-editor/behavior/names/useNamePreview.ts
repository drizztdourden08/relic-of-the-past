/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { fitEntry, fontReader, splitBlocks, splitLines, writableIndex } from '@rotp/languages';
import { NO_LINES, PREVIEW_LINE_CAP } from './names.constants';
import type { NamePreviewParams } from './names.type';

const useNamePreview = (params: NamePreviewParams) => {
  const { nameKey, dialogue, uses, names, metrics, terms } = params;
  const [at, setAt] = useState(0);

  useEffect(() => { setAt(0); }, [nameKey]);

  const lines = useMemo(
    () => (nameKey === null ? NO_LINES : (uses.lines.get(nameKey) ?? NO_LINES).slice(0, PREVIEW_LINE_CAP)),
    [nameKey, uses],
  );
  const position = Math.min(at, Math.max(0, lines.length - 1));
  const entryId = lines[position] ?? null;

  const written = useMemo(
    () => (metrics ? writableIndex(names.index, fontReader(metrics)) : names.index),
    [names, metrics],
  );

  const line = useMemo(() => {
    if (entryId === null || !metrics) return null;
    const entry = dialogue.find((candidate) => candidate.id === entryId);
    if (!entry) return null;
    const fit = fitEntry({ index: written, rules: names.rules, metrics, glossary: terms, entryId, tokens: entry.tokens });
    return {
      entryId,
      blocks: splitBlocks(splitLines(fit.tokens, metrics, terms)),
      status: fit.result.status,
      detail: fit.result.detail ?? null,
    };
  }, [entryId, dialogue, written, names, metrics, terms]);

  const previous = useCallback(() => setAt((current) => Math.max(0, current - 1)), []);
  const next = useCallback(
    () => setAt((current) => Math.min(lines.length - 1, current + 1)),
    [lines.length],
  );

  return { line, position, total: lines.length, previous, next };
};

export { useNamePreview };
