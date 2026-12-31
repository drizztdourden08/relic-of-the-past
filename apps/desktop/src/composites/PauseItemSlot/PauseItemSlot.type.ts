/* @layer renderer-hud @kind types */
interface PauseItemSlotProps {
  saveSlotIndex: number;
  itemValue: number;
  selected: boolean;
  animate?: boolean;
  brackets?: boolean;
  scale: number;
  spritesBase: string;
}

export type { PauseItemSlotProps };
