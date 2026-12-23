/* @layer shared-game @kind types */
import type { NameMatch } from './convert.type';

type PhraseSplit = { head: string; tail: string };

type NameSplit = { match: NameMatch; tailLength: number };

export type { NameSplit, PhraseSplit };
