/* @layer renderer-components @kind types */
import type { Span } from './color-span.type';

type ColorSpan = Span & { row: readonly string[] };

export type { ColorSpan };
