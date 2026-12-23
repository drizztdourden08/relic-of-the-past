/* @layer renderer-lib @kind types */
type LayoutNameProblem = 'empty' | 'taken';

interface NamedLayout {
  id: string;
  label: string;
}

export type { LayoutNameProblem, NamedLayout };
