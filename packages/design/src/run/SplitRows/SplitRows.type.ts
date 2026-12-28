/* @layer site-kit @kind types */
type SplitPace = 'ahead' | 'behind' | 'none';

interface SplitRowLine {
  id: string;
  name: string;
  gap: string | null;
  time: string | null;
  pace: SplitPace;
  reached: boolean;
}

interface SplitRowsProps {
  rows: readonly SplitRowLine[];
  label: string;
  className?: string;
}

export type { SplitPace, SplitRowLine, SplitRowsProps };
