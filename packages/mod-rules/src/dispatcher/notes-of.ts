/* @layer packages @kind logic */
import type { ActiveRules } from './hook-dispatcher.type';

const notesOf = (order: readonly ActiveRules[], onFault: (row: ActiveRules, text: string) => void): Record<string, string> => {
  const notes: Record<string, string> = {};
  for (const row of order) {
    try {
      notes[row.modId] = row.box.note();
    } catch (error) {
      onFault(row, error instanceof Error ? error.message : String(error));
    }
  }
  return notes;
};

export { notesOf };
