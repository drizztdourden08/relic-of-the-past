/* @layer renderer-hud @kind types */
import type { PauseHeadingWords } from '../../composites/PauseHeading';

interface PauseEquipmentPanelProps {
  sword: number;
  shield: number;
  armor: number;
  heartPieces: number;
  isInDungeon: boolean;
  bigKeys: number;
  maps: number;
  compasses: number;
  palaceIndex: number;
  basket?: number;
  headings?: PauseHeadingWords;
  headingOnFrame?: boolean;
  scale: number;
  spritesBase: string;
  className?: string;
}

interface EquipDotsProps {
  tile: number;
  spritesBase: string;
}

interface EquipFooterProps {
  isInDungeon: boolean;
  heartPieces: number;
  basket: number;
  hasMap: boolean;
  hasCompass: boolean;
  hasBigKey: boolean;
  headingWord?: string;
  hidesHeading?: boolean;
  scale: number;
  spritesBase: string;
}

export type { EquipDotsProps, EquipFooterProps, PauseEquipmentPanelProps };
