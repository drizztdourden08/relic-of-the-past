/* @layer package @kind logic */
import type { HideRules, PictureKind } from '../rules/hide-rules.type';

const NEEDS: Readonly<Record<PictureKind, (sentStep: number | null, step: number) => boolean>> = {
  live: () => true,
  still: (sentStep, step) => sentStep !== step,
  words: () => false,
};

const needsNewPicture = ({ picture }: Pick<HideRules, 'picture'>, sentStep: number | null, step: number): boolean => (
  NEEDS[picture.kind](sentStep, step)
);

export { needsNewPicture };
