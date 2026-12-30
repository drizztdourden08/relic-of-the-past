/* @layer renderer-components @kind types */
interface HudSizeToggleProps {
  layoutId: string;
  disabled?: boolean;
  onChange: (layoutId: string) => void;
}

export type { HudSizeToggleProps };
