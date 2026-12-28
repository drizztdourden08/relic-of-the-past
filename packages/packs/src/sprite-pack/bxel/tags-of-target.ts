/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { bxelName } from './bxel-name';
import { BXEL_STILL_FRAMES, FRAME_MS } from './bxel.constants';
import type { BxelPicture, BxelStep, BxelTag } from './bxel.type';

const stepOf = (picture: BxelPicture, frames: number): BxelStep => ({ picture, durationMs: Math.max(1, Math.round(frames * FRAME_MS)) });

const tagsOfTarget = ({ animations }: SpriteTargetRecord, pictures: readonly BxelPicture[]): BxelTag[] => {
  const moving = animations.map(({ label, steps }) => ({
    label,
    steps: steps.flatMap(({ pose, frames }) => pictures.filter((picture) => picture.pose === pose).map((picture) => stepOf(picture, frames))),
  }));
  const used = new Set(moving.flatMap(({ steps }) => steps.map(({ picture }) => picture.pose)));
  const still = pictures
    .filter(({ pose }) => !used.has(pose))
    .map((picture) => ({ label: picture.label, steps: [stepOf(picture, BXEL_STILL_FRAMES)] }));
  const names = new Set<string>();
  return [...moving, ...still].filter(({ steps }) => steps.length > 0).map(({ label, steps }) => {
    const name = bxelName(label, names);
    names.add(name.toLowerCase());
    return { name, steps };
  });
};

export { tagsOfTarget };
