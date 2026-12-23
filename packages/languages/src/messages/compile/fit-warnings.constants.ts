/* @layer shared-game @kind constants */
import type { FitResult } from '../names/fit/fit.type';

const MAX_LISTED = 20;

const REASONS: Record<FitResult['status'], string> = {
  fits: 'fits',
  rewrapped: 'was wrapped again',
  'too-long': 'is too long, so the name below it is used',
  'bad-glyph': 'uses a glyph the font does not have, so the name below it is used',
};

export { MAX_LISTED, REASONS };
