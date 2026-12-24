/* @layer shared-game @kind logic */
import type { SetNameVariable } from '../../../variables/types';
import type { NamedText } from './text-change.type';

const rowsByKey = ({ nameVariables }: NamedText): Map<string, SetNameVariable> => (
  new Map((nameVariables ?? []).map((row) => [row.key, row]))
);

export { rowsByKey };
