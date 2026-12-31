/* @layer packages @kind logic */
import type { ModFileMap } from '../mod-finding.type';

const textIn = (files: ModFileMap, file: string): string | null => {
  const bytes = files.get(file);
  return bytes === undefined ? null : new TextDecoder().decode(bytes);
};

export { textIn };
