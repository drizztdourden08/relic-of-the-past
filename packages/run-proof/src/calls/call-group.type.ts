/* @layer shared-run @kind types */
type CallGroup = 'play' | 'setup' | 'own' | 'read' | 'quiet' | 'pad' | 'memory' | 'grant' | 'never' | 'test';

type SortedCall = CallGroup | 'unsorted';

export type { CallGroup, SortedCall };
