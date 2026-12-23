/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { DialogueEntry } from '@rotp/languages';
import type { NameUses } from './names.type';

const useNameUses = (dialogue: DialogueEntry[]): NameUses => useMemo(() => {
  const lines = new Map<string, number[]>();
  for (const entry of dialogue) {
    const seen = new Set<string>();
    for (const token of entry.tokens) {
      if (token.t !== 'ref' || seen.has(token.key)) continue;
      seen.add(token.key);
      const list = lines.get(token.key);
      if (list) list.push(entry.id);
      else lines.set(token.key, [entry.id]);
    }
  }
  const counts: Record<string, number> = {};
  for (const [key, list] of lines) counts[key] = list.length;
  return { counts, lines };
}, [dialogue]);

export { useNameUses };
