/* @layer site-kit @kind types */
interface RunCardFact {
  label: string;
  value: string;
}

interface RunCardClock {
  large: string;
  small: string;
}

interface RunCardContent {
  heading: string;
  badge: string;
  title: string | null;
  clock: RunCardClock | null;
  facts: readonly RunCardFact[];
  chips: readonly string[];
  codeLabel: string;
  code: string;
}

interface RunCardProps {
  card: RunCardContent;
  className?: string;
}

export type { RunCardClock, RunCardContent, RunCardFact, RunCardProps };
