/* @layer renderer-lib @kind types */
type ReplaceChoice = 'replace' | 'both';

type AskReplace = (title: string) => Promise<ReplaceChoice | null>;

export type { AskReplace, ReplaceChoice };
