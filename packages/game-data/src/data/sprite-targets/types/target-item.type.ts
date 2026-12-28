/* @layer shared-game @kind types */
import type { ItemId } from '../../types/ids';

type ItemPicture = { pose: string; files: string[] };

type TargetItem = { id: ItemId; pictures: ItemPicture[] };

export type { ItemPicture, TargetItem };
