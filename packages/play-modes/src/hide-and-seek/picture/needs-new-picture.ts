/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import { PICTURE_NEEDS } from './picture-needs.constants';

const needsNewPicture = ({ picture }: Pick<HideRules, 'picture'>, sentStep: number | null, step: number): boolean => (
  PICTURE_NEEDS[picture.kind](sentStep, step)
);

export { needsNewPicture };
