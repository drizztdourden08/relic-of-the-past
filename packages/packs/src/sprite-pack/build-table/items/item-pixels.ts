/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord, TargetPose } from '@rotp/game-data';
import type { CheckedCell } from '../../check/sprite-check.type';
import { pictureHits } from '../../picture/picture-hits';
import { poseLayout } from '../../picture/pose-layout';
import { ITEM_ART_SIZE } from './item-art.constants';

const itemPixels = (target: SpriteTargetRecord, pose: TargetPose, cells: readonly CheckedCell[]): Uint8Array => {
  const layout = poseLayout(target, pose);
  const left = Math.floor((ITEM_ART_SIZE - layout.width) / 2);
  const top = Math.floor((ITEM_ART_SIZE - layout.height) / 2);
  const drawn = new Map(cells.map(({ id, pixels }) => [id, pixels]));
  return Uint8Array.from({ length: ITEM_ART_SIZE * ITEM_ART_SIZE }, (_, at) => {
    const point = { x: (at % ITEM_ART_SIZE) - left, y: Math.floor(at / ITEM_ART_SIZE) - top };
    return pictureHits(layout, point).map(({ cell, index }) => drawn.get(cell)?.[index] ?? 0).find((color) => color !== 0) ?? 0;
  });
};

export { itemPixels };
