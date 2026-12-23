/* @layer shared-game @kind logic */
import type { FitResult } from '../names/fit/fit.type';

const MAX_LISTED = 20;

const placeOf = (result: FitResult): string => (
  'entryId' in result.where ? `line ${result.where.entryId}` : `menu slot ${result.where.menuSlot}`
);

const REASONS: Record<FitResult['status'], string> = {
  fits: 'fits',
  rewrapped: 'was wrapped again',
  'too-long': 'is too long, so the name below it is used',
  'bad-glyph': 'uses a glyph the font does not have, so the name below it is used',
};

const lineOf = (result: FitResult): string => {
  const detail = result.detail ? ` (${result.detail})` : '';
  return `${placeOf(result)} ${REASONS[result.status]}${detail}: ${result.names.join(', ')}`;
};

const fitWarnings = (setId: string, report: FitResult[]): string[] => {
  const wrapped = report.filter((result) => result.status === 'rewrapped');
  const misfits = report.filter((result) => result.status !== 'rewrapped' && result.status !== 'fits');
  const warnings = misfits.slice(0, MAX_LISTED).map((result) => `Language set "${setId}": ${lineOf(result)}`);
  if (misfits.length > MAX_LISTED) {
    warnings.push(`Language set "${setId}": ${misfits.length - MAX_LISTED} more names did not fit.`);
  }
  if (wrapped.length > 0) {
    const ids = wrapped.slice(0, MAX_LISTED).map(placeOf).join(', ');
    warnings.push(`Language set "${setId}": ${wrapped.length} lines were wrapped again for renamed names (${ids}).`);
  }
  return warnings;
};

export { fitWarnings };
