/* @layer renderer-hud @kind types */
interface PauseBottlePanelProps {
  bottles: number[];
  selectedIndex: number;
  brackets?: boolean;
  scale: number;
  spritesBase: string;
  className?: string;
}

export type { PauseBottlePanelProps };
