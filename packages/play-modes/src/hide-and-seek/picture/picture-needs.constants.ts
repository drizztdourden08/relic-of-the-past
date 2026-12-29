/* @layer package @kind constants */
import type { PictureKind } from '../rules/hide-rules.type';

const PICTURE_NEEDS: Readonly<Record<PictureKind, (sentStep: number | null, step: number) => boolean>> = {
  live: () => true,
  still: (sentStep, step) => sentStep !== step,
  words: () => false,
};

export { PICTURE_NEEDS };
