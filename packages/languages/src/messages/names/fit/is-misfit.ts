/* @layer shared-game @kind logic */
import type { FitStatus } from './fit.type';

const isMisfit = (status: FitStatus): boolean => status === 'too-long' || status === 'bad-glyph';

export { isMisfit };
