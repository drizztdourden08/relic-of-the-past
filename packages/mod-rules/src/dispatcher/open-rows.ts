/* @layer packages @kind logic */
import type { ActiveRules, RowsInput } from './hook-dispatcher.type';

const openRows = ({ sources, memory, onFault }: RowsInput): ActiveRules[] =>
  sources.flatMap((source): ActiveRules[] => {
    try {
      return [{ ...source, box: source.open(memory[source.modId]) }];
    } catch (error) {
      onFault(source.modId, error instanceof Error ? error.message : String(error));
      return [];
    }
  });

export { openRows };
