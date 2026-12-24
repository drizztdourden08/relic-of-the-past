/* @layer shared-store @kind types */
type PackFileProblem = 'unreadable' | 'wrong-kind' | 'newer' | 'too-large' | 'damaged' | 'unknown';

export type { PackFileProblem };
