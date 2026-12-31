/* @layer renderer-hud @kind types */
type ItemArt = 'hud' | 'gba';

interface PauseItemSlotProps {
  saveSlotIndex: number;
  itemValue: number;
  selected: boolean;
  animate?: boolean;
  brackets?: boolean;
  scale: number;
  spritesBase: string;
}

export type { ItemArt, PauseItemSlotProps };
