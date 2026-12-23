/* @layer renderer-components @kind types */
interface LayerApplyBarProps {
  busy: boolean;
  hasProfile: boolean;
  changed: boolean;
  canCopy: boolean;
  status: string | null;
  trackerNames: boolean;
  onTrackerNames: (next: boolean) => void;
  onApply: () => Promise<void>;
  onCopy: () => Promise<void>;
}

export type { LayerApplyBarProps };
