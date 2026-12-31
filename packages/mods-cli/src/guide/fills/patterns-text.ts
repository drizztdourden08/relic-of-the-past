/* @layer packages @kind logic */
import { fieldRows } from '../../reference/fields/field-rows';
import { FITS_RE } from './patterns-text.constants';

const patternsText = (): string => {
  const lines = fieldRows().flatMap(({ path, limits }) => limits.flatMap((limit) => {
    const pattern = FITS_RE.exec(limit)?.[1];
    return pattern === undefined ? [] : [`${path}  ${pattern}`];
  }));
  return `\`\`\`text\n${[...new Set(lines)].join('\n')}\n\`\`\``;
};

export { patternsText };
