/* @layer renderer-components @kind types */
interface BoundValue { path: string; expr: string }

type SectionKey = 'layout' | 'sizeBox' | 'appearance' | 'content' | 'animation' | 'transitions' | 'states';

export type { BoundValue, SectionKey };
