/* @layer shared-asset-extraction @kind logic */
import type { NamedLines } from './plain-lines.type';

const plainLines = ({ lines, names }: NamedLines): string[] => lines.map((line) => (
  Object.entries(names).reduce((text, [key, name]) => text.replaceAll(`[@${key}]`, name), line)
));

export { plainLines };
