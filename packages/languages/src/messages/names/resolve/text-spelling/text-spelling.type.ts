/* @layer shared-game @kind types */
import type { FormId } from '../../../variables/types';

type BreakId = '1' | '2' | '3' | 's' | 'w';

type TextSpelling = { number: number; form: FormId; breakId: BreakId | null };

export type { BreakId, TextSpelling };
