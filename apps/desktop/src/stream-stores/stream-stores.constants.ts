/* @layer renderer-lib @kind constants */
import type { AnnotationKind } from '@rotp/navigation';

const DETAIL_SEPARATOR = ':';

const FILLED_KINDS: ReadonlySet<AnnotationKind> = new Set<AnnotationKind>(['chest', 'big-chest', 'npc-check', 'standing-item']);

const TEXT_CHUNK_BYTES = 0x8000;

export { DETAIL_SEPARATOR, FILLED_KINDS, TEXT_CHUNK_BYTES };
