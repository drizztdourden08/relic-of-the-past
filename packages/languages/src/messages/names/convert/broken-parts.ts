/* @layer shared-game @kind logic */
import type { NameMatch } from './convert.type';

const brokenParts = ({ broken }: NameMatch): [string, string] => {
  const [head = '', tail = ''] = broken?.text.split(`[${broken.row}]`) ?? [];
  return [head, tail];
};

export { brokenParts };
