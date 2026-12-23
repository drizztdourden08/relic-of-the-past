/* @layer renderer-lib @kind logic */
import type { LayoutNameProblem, NamedLayout } from './layout-document-io.type';

const fold = (name: string): string => name.trim().toLocaleLowerCase();

const layoutNameProblem = (name: string, taken: readonly NamedLayout[], exceptId: string | null): LayoutNameProblem | null => {
  const wanted = fold(name);
  if (!wanted) return 'empty';
  return taken.some((layout) => layout.id !== exceptId && fold(layout.label) === wanted) ? 'taken' : null;
};

export { layoutNameProblem };
