/* @layer shared-game @kind types */
import type { HintContent } from '../../../world/telepathic-hints';

type HintEntryReader = (raw: Record<string, unknown>) => HintContent | undefined;

export type { HintEntryReader };
