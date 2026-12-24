/* @layer shared-game @kind types */
import type { FormId } from '../../../variables/types';

type BreakRow = 1 | 2 | 3;

type TextSpelling = { number: number; form: FormId; row: BreakRow | null };

export type { BreakRow, TextSpelling };
