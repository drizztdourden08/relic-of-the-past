/* @layer shared-game @kind types */
import type { FormId } from '../../variables/types';

type NameTexts = { base?: string | undefined; forms?: Record<FormId, string> };

export type { NameTexts };
