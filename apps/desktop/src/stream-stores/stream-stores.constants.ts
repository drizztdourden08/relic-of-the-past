/* @layer renderer-lib @kind constants */
import type { AnnotationKind } from '@rotp/navigation';

const DETAIL_SEPARATOR = ':';

const FILLED_KINDS: ReadonlySet<AnnotationKind> = new Set<AnnotationKind>(['chest', 'big-chest', 'npc-check', 'standing-item']);

export { DETAIL_SEPARATOR, FILLED_KINDS };
